param(
    [string]$SqlitePath = (Join-Path $PSScriptRoot '..\database\backups\taskmate-pre-sqlserver-online-20261203-192403.db'),
    [string]$SqlServerConnectionString = 'Server=(localdb)\MSSQLLocalDB;Database=TaskMate;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=True'
)

$ErrorActionPreference = 'Stop'
$nugetRoot = if ($env:NUGET_PACKAGES) { $env:NUGET_PACKAGES } else { Join-Path $env:USERPROFILE '.nuget\packages' }
$native = Join-Path $nugetRoot 'sqlitepclraw.lib.e_sqlite3\2.1.14\runtimes\win-x64\native'
$env:PATH = "$native;$env:PATH"

Add-Type -Path (Join-Path $nugetRoot 'sqlitepclraw.core\2.1.14\lib\netstandard2.0\SQLitePCLRaw.core.dll')
Add-Type -Path (Join-Path $nugetRoot 'sqlitepclraw.provider.e_sqlite3\2.1.14\lib\netstandard2.0\SQLitePCLRaw.provider.e_sqlite3.dll')
Add-Type -Path (Join-Path $nugetRoot 'microsoft.data.sqlite.core\10.0.16\lib\net8.0\Microsoft.Data.Sqlite.dll')
Add-Type -Path (Join-Path $nugetRoot 'microsoft.data.sqlclient\6.1.8\lib\net8.0\Microsoft.Data.SqlClient.dll')
[SQLitePCL.raw]::SetProvider((New-Object SQLitePCL.SQLite3Provider_e_sqlite3))
[SQLitePCL.raw]::FreezeProvider()

function Convert-SqliteValue([string]$Column, $Value) {
    if ($Value -is [System.DBNull]) { return [System.DBNull]::Value }
    if ($Value -is [datetime] -or $Value -is [decimal] -or $Value -is [guid] -or $Value -is [timespan]) { return $Value }

    if ($Column -match '(^Id$|UserId$|CourseId$|TaskId$)') { return [guid]::Parse([string]$Value) }
    if ($Column -eq 'IsCompleted') { return ([convert]::ToInt32($Value) -ne 0) }
    if ($Column -in @('TargetTasksCount', 'PomodoroSessionsCount', 'PomodoroMinutesSpent', 'EstimatedMinutes', 'ReminderMinutesBefore', 'DayOfWeek')) { return [convert]::ToInt32($Value) }
    if ($Column -in @('ExpectedGrade', 'ActualGrade')) { return [decimal]::Parse([string]$Value, [Globalization.CultureInfo]::InvariantCulture) }
    if ($Column -in @('StartDate', 'DueDate', 'WeekStartDate')) { return [datetime]::ParseExact([string]$Value, 'yyyy-MM-dd', [Globalization.CultureInfo]::InvariantCulture) }
    if ($Column -in @('DueTime', 'StartTime', 'EndTime')) { return [timespan]::Parse([string]$Value, [Globalization.CultureInfo]::InvariantCulture) }
    if ($Column -in @('CreatedAtUtc', 'UpdatedAtUtc', 'ExpiresAtUtc', 'ReminderDateTime')) { return [datetime]::Parse([string]$Value, [Globalization.CultureInfo]::InvariantCulture, [Globalization.DateTimeStyles]::RoundtripKind) }
    return $Value
}

if (-not (Test-Path -LiteralPath $SqlitePath)) { throw "SQLite backup was not found: $SqlitePath" }
$sqlite = [Microsoft.Data.Sqlite.SqliteConnection]::new("Data Source=$SqlitePath;Mode=ReadOnly")
$sqlServer = [Microsoft.Data.SqlClient.SqlConnection]::new($SqlServerConnectionString)
$tables = @('Users', 'PendingRegistrations', 'Courses', 'Tasks', 'Subtasks', 'WeeklyGoals', 'WeeklySchedules')

try {
    $sqlite.Open()
    $check = $sqlite.CreateCommand()
    $check.CommandText = 'PRAGMA integrity_check;'
    if ($check.ExecuteScalar() -ne 'ok') { throw 'SQLite backup integrity check failed.' }

    $sqlServer.Open()
    foreach ($table in $tables) {
        $emptyCheck = $sqlServer.CreateCommand()
        $emptyCheck.CommandText = "SELECT COUNT(*) FROM [$table];"
        if ([convert]::ToInt32($emptyCheck.ExecuteScalar()) -ne 0) { throw "Target table [$table] is not empty; import cancelled." }
    }

    $transaction = $sqlServer.BeginTransaction()
    $results = @()
    try {
        foreach ($table in $tables) {
            $read = $sqlite.CreateCommand()
            $read.CommandText = "SELECT * FROM [$table];"
            $reader = $read.ExecuteReader()
            $count = 0
            try {
                while ($reader.Read()) {
                    $columns = for ($index = 0; $index -lt $reader.FieldCount; $index++) { $reader.GetName($index) }
                    $quotedColumns = ($columns | ForEach-Object { "[$_]" }) -join ', '
                    $parameterNames = for ($index = 0; $index -lt $columns.Count; $index++) { "@p$index" }
                    $insert = $sqlServer.CreateCommand()
                    $insert.Transaction = $transaction
                    $insert.CommandText = "INSERT INTO [$table] ($quotedColumns) VALUES ($($parameterNames -join ', '));"
                    for ($index = 0; $index -lt $columns.Count; $index++) {
                        $value = Convert-SqliteValue $columns[$index] $reader.GetValue($index)
                        [void]$insert.Parameters.AddWithValue($parameterNames[$index], $value)
                    }
                    [void]$insert.ExecuteNonQuery()
                    $count++
                }
            }
            finally { $reader.Dispose() }
            $results += [pscustomobject]@{ Table = $table; ImportedRows = $count }
        }
        $transaction.Commit()
    }
    catch {
        $transaction.Rollback()
        throw
    }

    $results | Format-Table -AutoSize
    $constraintCheck = $sqlServer.CreateCommand()
    $constraintCheck.CommandText = 'DBCC CHECKCONSTRAINTS WITH ALL_CONSTRAINTS;'
    $constraintReader = $constraintCheck.ExecuteReader()
    try {
        if ($constraintReader.Read()) { throw 'SQL Server constraint validation reported violations.' }
    }
    finally { $constraintReader.Dispose() }
    Write-Host 'Import completed and SQL Server constraints are valid.'
}
finally {
    $sqlite.Dispose()
    $sqlServer.Dispose()
}

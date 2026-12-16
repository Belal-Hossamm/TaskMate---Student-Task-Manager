using System.Globalization;
using Microsoft.Data.SqlClient;
using Microsoft.Data.Sqlite;

var backupPath = args.Length > 0
    ? args[0]
    : Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "..", "database", "backups", "taskmate-pre-sqlserver-online-20261203-192403.db"));
var sqlServerConnectionString = args.Length > 1
    ? args[1]
    : "Server=(localdb)\\MSSQLLocalDB;Database=TaskMate;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=True";
var tables = new[] { "Users", "PendingRegistrations", "Courses", "Tasks", "Subtasks", "WeeklyGoals", "WeeklySchedules" };

if (!File.Exists(backupPath))
{
    throw new FileNotFoundException("SQLite backup was not found.", backupPath);
}

await using var sqlite = new SqliteConnection($"Data Source={backupPath};Mode=ReadOnly");
await using var sqlServer = new SqlConnection(sqlServerConnectionString);
await sqlite.OpenAsync();
await sqlServer.OpenAsync();

await using (var integrity = sqlite.CreateCommand())
{
    integrity.CommandText = "PRAGMA integrity_check;";
    if (!string.Equals((string?)await integrity.ExecuteScalarAsync(), "ok", StringComparison.OrdinalIgnoreCase))
    {
        throw new InvalidOperationException("SQLite backup integrity check failed.");
    }
}

foreach (var table in tables)
{
    await using var targetCount = new SqlCommand($"SELECT COUNT(*) FROM [{table}];", sqlServer);
    if (Convert.ToInt32(await targetCount.ExecuteScalarAsync(), CultureInfo.InvariantCulture) != 0)
    {
        throw new InvalidOperationException($"Target table [{table}] is not empty; import cancelled.");
    }
}

var results = new List<(string Table, int Rows)>();
await using var transaction = (SqlTransaction)await sqlServer.BeginTransactionAsync();
try
{
    foreach (var table in tables)
    {
        await using var sourceCommand = sqlite.CreateCommand();
        sourceCommand.CommandText = $"SELECT * FROM [{table}];";
        await using var reader = await sourceCommand.ExecuteReaderAsync();
        var columns = Enumerable.Range(0, reader.FieldCount).Select(reader.GetName).ToArray();
        var quotedColumns = string.Join(", ", columns.Select(column => $"[{column}]"));
        var parameterNames = Enumerable.Range(0, columns.Length).Select(index => $"@p{index}").ToArray();
        var imported = 0;

        while (await reader.ReadAsync())
        {
            await using var insert = new SqlCommand(
                $"INSERT INTO [{table}] ({quotedColumns}) VALUES ({string.Join(", ", parameterNames)});",
                sqlServer,
                transaction);
            for (var index = 0; index < columns.Length; index++)
            {
                insert.Parameters.AddWithValue(parameterNames[index], ConvertSqliteValue(columns[index], reader.GetValue(index)) ?? DBNull.Value);
            }

            await insert.ExecuteNonQueryAsync();
            imported++;
        }

        results.Add((table, imported));
    }

    await transaction.CommitAsync();
}
catch
{
    await transaction.RollbackAsync();
    throw;
}

await using (var constraintCheck = new SqlCommand("DBCC CHECKCONSTRAINTS WITH ALL_CONSTRAINTS;", sqlServer))
await using (var reader = await constraintCheck.ExecuteReaderAsync())
{
    if (await reader.ReadAsync())
    {
        throw new InvalidOperationException("SQL Server constraint validation reported violations.");
    }
}

foreach (var result in results)
{
    Console.WriteLine($"{result.Table}: {result.Rows}");
}
Console.WriteLine("Import completed and SQL Server constraints are valid.");

static object? ConvertSqliteValue(string column, object value)
{
    if (value is DBNull) return null;
    if (value is DateTime or DateTimeOffset or decimal or Guid or TimeSpan) return value;

    var text = Convert.ToString(value, CultureInfo.InvariantCulture) ?? string.Empty;
    if (column is "Id" or "UserId" or "CourseId" or "TaskId") return Guid.Parse(text);
    if (column == "IsCompleted") return Convert.ToInt32(value, CultureInfo.InvariantCulture) != 0;
    if (column is "TargetTasksCount" or "PomodoroSessionsCount" or "PomodoroMinutesSpent" or "EstimatedMinutes" or "ReminderMinutesBefore" or "DayOfWeek") return Convert.ToInt32(value, CultureInfo.InvariantCulture);
    if (column is "ExpectedGrade" or "ActualGrade") return decimal.Parse(text, CultureInfo.InvariantCulture);
    if (column is "StartDate" or "DueDate" or "WeekStartDate") return DateOnly.ParseExact(text, "yyyy-MM-dd", CultureInfo.InvariantCulture);
    if (column is "DueTime" or "StartTime" or "EndTime") return TimeOnly.Parse(text, CultureInfo.InvariantCulture);
    if (column is "CreatedAtUtc" or "UpdatedAtUtc" or "ExpiresAtUtc" or "ReminderDateTime") return DateTime.Parse(text, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind);
    return value;
}

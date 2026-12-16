using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Services;

public sealed record EmailReminderPreferencesDto(bool Enabled, int HoursBeforeDue, bool SmtpConfigured, string? TimeZoneId = null);

public sealed record EmailReminderSendResult(int SentCount, string RecipientEmail, bool SmtpConfigured);

public interface ITaskEmailReminderService
{
    EmailReminderPreferencesDto GetPreferences(Guid userId);
    Task<EmailReminderPreferencesDto> UpdatePreferencesAsync(Guid userId, bool enabled, int hoursBeforeDue, CancellationToken cancellationToken, string? timeZoneId = null);
    Task<EmailReminderSendResult> SendRemindersForUserAsync(Guid userId, CancellationToken cancellationToken);
    void TriggerCheck();
}

public sealed class TaskEmailReminderService : BackgroundService, ITaskEmailReminderService
{
    private static readonly TimeSpan CheckInterval = TimeSpan.FromMinutes(1);
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web) { WriteIndented = true };

    private readonly IServiceScopeFactory _scopeFactory;
    private readonly IEmailSender _emailSender;
    private readonly IOptions<EmailOptions> _emailOptions;
    private readonly TimeProvider _timeProvider;
    private readonly ILogger<TaskEmailReminderService> _logger;
    private readonly string _prefsPath;
    private readonly string _sentPath;
    private readonly SemaphoreSlim _stateLock = new(1, 1);
    private readonly SemaphoreSlim _wakeSignal = new(0, 1);

    private Dictionary<Guid, UserReminderPref> _prefs = new();
    private Dictionary<string, DateTime> _sentKeys = new(StringComparer.Ordinal);
    private bool _loaded;

    private sealed class UserReminderPref
    {
        public bool Enabled { get; set; } = true;
        public int HoursBeforeDue { get; set; } = 24;
        public string? TimeZoneId { get; set; }
    }

    public TaskEmailReminderService(
        IServiceScopeFactory scopeFactory,
        IEmailSender emailSender,
        IOptions<EmailOptions> emailOptions,
        IHostEnvironment environment,
        TimeProvider timeProvider,
        ILogger<TaskEmailReminderService> logger)
    {
        _scopeFactory = scopeFactory;
        _emailSender = emailSender;
        _emailOptions = emailOptions;
        _timeProvider = timeProvider;
        _logger = logger;

        var appDataDir = Path.Combine(environment.ContentRootPath, "App_Data");
        Directory.CreateDirectory(appDataDir);
        _prefsPath = Path.Combine(appDataDir, "email-reminder-prefs.json");
        _sentPath = Path.Combine(appDataDir, "sent-reminders.json");
    }

    private bool IsSmtpConfigured()
    {
        var opts = _emailOptions.Value;
        return !string.IsNullOrWhiteSpace(opts.Host) && !string.IsNullOrWhiteSpace(opts.FromAddress);
    }

    private void EnsureLoadedLocked()
    {
        if (_loaded) return;
        _loaded = true;

        if (File.Exists(_prefsPath))
        {
            try
            {
                var json = File.ReadAllText(_prefsPath);
                _prefs = JsonSerializer.Deserialize<Dictionary<Guid, UserReminderPref>>(json, JsonOptions) ?? new();
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not load email reminder preferences; starting fresh.");
            }
        }

        if (File.Exists(_sentPath))
        {
            try
            {
                var json = File.ReadAllText(_sentPath);
                _sentKeys = JsonSerializer.Deserialize<Dictionary<string, DateTime>>(json, JsonOptions) ?? new();
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not load sent-reminders state; starting fresh.");
            }
        }
    }

    private async Task SavePrefsLockedAsync(CancellationToken cancellationToken)
    {
        var json = JsonSerializer.Serialize(_prefs, JsonOptions);
        await File.WriteAllTextAsync(_prefsPath, json, cancellationToken);
    }

    private async Task SaveSentLockedAsync(CancellationToken cancellationToken)
    {
        // Prune entries older than 7 days to keep the file small
        var cutoff = _timeProvider.GetUtcNow().UtcDateTime.AddDays(-7);
        foreach (var staleKey in _sentKeys.Where(kv => kv.Value < cutoff).Select(kv => kv.Key).ToList())
        {
            _sentKeys.Remove(staleKey);
        }

        var json = JsonSerializer.Serialize(_sentKeys, JsonOptions);
        await File.WriteAllTextAsync(_sentPath, json, cancellationToken);
    }

    public EmailReminderPreferencesDto GetPreferences(Guid userId)
    {
        _stateLock.Wait();
        try
        {
            EnsureLoadedLocked();
            var pref = _prefs.TryGetValue(userId, out var found) ? found : new UserReminderPref();
            return new EmailReminderPreferencesDto(pref.Enabled, pref.HoursBeforeDue, IsSmtpConfigured(), pref.TimeZoneId);
        }
        finally
        {
            _stateLock.Release();
        }
    }

    public async Task<EmailReminderPreferencesDto> UpdatePreferencesAsync(Guid userId, bool enabled, int hoursBeforeDue, CancellationToken cancellationToken, string? timeZoneId = null)
    {
        var clampedHours = Math.Clamp(hoursBeforeDue, 1, 168);
        await _stateLock.WaitAsync(cancellationToken);
        try
        {
            EnsureLoadedLocked();
            var zoneId = timeZoneId is null ? _prefs.GetValueOrDefault(userId)?.TimeZoneId : StudentTime.Zone(timeZoneId).Id;
            _prefs[userId] = new UserReminderPref
            {
                Enabled = enabled,
                HoursBeforeDue = clampedHours,
                TimeZoneId = zoneId
            };
            await SavePrefsLockedAsync(cancellationToken);
            TriggerCheck();
            return new EmailReminderPreferencesDto(enabled, clampedHours, IsSmtpConfigured(), zoneId);
        }
        finally
        {
            _stateLock.Release();
        }
    }

    public void TriggerCheck()
    {
        try { _wakeSignal.Release(); }
        catch (SemaphoreFullException) { /* A check is already queued. */ }
    }

    public async Task<EmailReminderSendResult> SendRemindersForUserAsync(Guid userId, CancellationToken cancellationToken)
    {
        var pref = GetPreferences(userId);
        using var scope = _scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<TaskMateDbContext>();

        var user = await db.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Id == userId, cancellationToken)
            ?? throw new InvalidOperationException("User not found.");

        var items = await BuildDueItemsForUserAsync(db, userId, StudentTime.Zone(pref.TimeZoneId),
            _timeProvider.GetUtcNow().UtcDateTime, cancellationToken);

        if (items.Count > 0)
        {
            await _emailSender.SendTaskReminderEmailAsync(user.Email!, user.Name, items, cancellationToken);
        }

        return new EmailReminderSendResult(items.Count, user.Email!, IsSmtpConfigured());
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            await Task.Delay(TimeSpan.FromSeconds(10), stoppingToken);
        }
        catch (OperationCanceledException)
        {
            return;
        }

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await ProcessAllUsersAsync(stoppingToken);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while processing automatic email task reminders.");
            }

            try
            {
                await _wakeSignal.WaitAsync(CheckInterval, stoppingToken);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }

    private async Task ProcessAllUsersAsync(CancellationToken cancellationToken)
    {
        using var scope = _scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<TaskMateDbContext>();

        var nowUtc = _timeProvider.GetUtcNow().UtcDateTime;

        var users = await db.Users
            .AsNoTracking()
            .Select(u => new { u.Id, u.Email, u.Name })
            .ToListAsync(cancellationToken);

        foreach (var user in users)
        {
            if (string.IsNullOrWhiteSpace(user.Email)) continue;

            var pref = GetPreferences(user.Id);
            if (!pref.Enabled) continue;

            var zone = StudentTime.Zone(pref.TimeZoneId);
            var todayKey = DateOnly.FromDateTime(StudentTime.Local(nowUtc, zone)).ToString("yyyy-MM-dd");
            var dueItems = await BuildDueItemsForUserAsync(db, user.Id, zone, nowUtc, cancellationToken);
            if (dueItems.Count == 0) continue;

            static string MakeSentKey(Guid uid, TaskReminderEmailItem item, string dayKey) =>
                $"{uid}:{item.TaskId}:{dayKey}:{item.DueDate:yyyy-MM-dd}:{item.DueTime?.ToString("HHmm") ?? "none"}";

            List<TaskReminderEmailItem> unsentItems;
            await _stateLock.WaitAsync(cancellationToken);
            try
            {
                EnsureLoadedLocked();
                unsentItems = dueItems
                    .Where(item => !_sentKeys.ContainsKey(MakeSentKey(user.Id, item, todayKey)))
                    .ToList();
            }
            finally
            {
                _stateLock.Release();
            }

            if (unsentItems.Count == 0) continue;

            try
            {
                await _emailSender.SendTaskReminderEmailAsync(user.Email, user.Name, unsentItems, cancellationToken);

                await _stateLock.WaitAsync(cancellationToken);
                try
                {
                    EnsureLoadedLocked();
                    foreach (var item in unsentItems)
                    {
                        _sentKeys[MakeSentKey(user.Id, item, todayKey)] = nowUtc;
                    }
                    await SaveSentLockedAsync(cancellationToken);
                }
                finally
                {
                    _stateLock.Release();
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Failed to send reminder email to {Email}.", user.Email);
            }
        }
    }

    private static async Task<List<TaskReminderEmailItem>> BuildDueItemsForUserAsync(
        TaskMateDbContext db,
        Guid userId,
        TimeZoneInfo zone,
        DateTime nowUtc,
        CancellationToken cancellationToken)
    {
        var tasks = await db.Tasks
            .AsNoTracking()
            .Include(t => t.Course)
            .Where(t => t.UserId == userId && t.Status != TaskState.Completed && t.DueDate != null)
            .ToListAsync(cancellationToken);

        var items = new List<TaskReminderEmailItem>();

        foreach (var task in tasks)
        {
            var dueDate = task.DueDate!.Value;
            var dueTime = task.DueTime ?? new TimeOnly(23, 59, 59);
            var dueUtc = StudentTime.Utc(dueDate, dueTime, zone);
            // An explicit task time takes precedence. Unset reminders are silent.
            if (StudentTime.ReminderUtc(task, dueUtc) is not DateTime target || target > nowUtc) continue;
            var diff = dueUtc - nowUtc;
            var isOverdue = diff < TimeSpan.Zero;
            var label = FormatRemainingLabel(diff, isOverdue);

            items.Add(new TaskReminderEmailItem(
                task.Id,
                task.Title,
                task.Course?.Name,
                task.Course?.Color,
                dueDate,
                task.DueTime,
                task.Priority.ToString(),
                isOverdue,
                label));
        }

        return items
            .OrderByDescending(i => i.IsOverdue)
            .ThenBy(i => i.DueDate)
            .ThenBy(i => i.DueTime)
            .ToList();
    }

    private static string FormatRemainingLabel(TimeSpan diff, bool isOverdue)
    {
        if (isOverdue)
        {
            var abs = diff.Duration();
            if (abs.TotalDays >= 1) return $"Overdue by {(int)abs.TotalDays}d";
            if (abs.TotalHours >= 1) return $"Overdue by {(int)abs.TotalHours}h";
            return "Overdue";
        }

        if (diff.TotalHours < 1) return "Due in <1h";
        if (diff.TotalHours < 24) return $"Due in {(int)Math.Ceiling(diff.TotalHours)}h";
        return $"Due in {(int)Math.Ceiling(diff.TotalDays)}d";
    }
}

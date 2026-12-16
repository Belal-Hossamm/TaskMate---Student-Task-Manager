namespace TaskMate.Api.Domain;

// Task dates are wall-clock values. Only reminder instants and completion stamps are UTC.
public static class StudentTime
{
    public static TimeZoneInfo Zone(string? id)
    {
        return !string.IsNullOrWhiteSpace(id) && id.Length <= 128 &&
            TimeZoneInfo.TryFindSystemTimeZoneById(id, out var zone) ? zone : TimeZoneInfo.Utc;
    }

    public static DateTime Local(DateTime utc, TimeZoneInfo? zone) =>
        TimeZoneInfo.ConvertTimeFromUtc(DateTime.SpecifyKind(utc, DateTimeKind.Utc), zone ?? TimeZoneInfo.Utc);

    public static DateTime Utc(DateOnly date, TimeOnly time, TimeZoneInfo? zone)
    {
        zone ??= TimeZoneInfo.Utc;
        var local = date.ToDateTime(time, DateTimeKind.Unspecified);
        // Midnight can be skipped on a daylight saving transition.
        while (zone.IsInvalidTime(local)) local = local.AddMinutes(1);
        return TimeZoneInfo.ConvertTimeToUtc(local, zone);
    }

    public static DateTime? DueUtc(TaskItem task, TimeZoneInfo? zone) =>
        task.DueDate is DateOnly day ? Utc(day, task.DueTime ?? new TimeOnly(23, 59, 59), zone) : null;

    public static DateTime? ReminderUtc(TaskItem task, DateTime? dueUtc)
    {
        if (task.ReminderDateTime is DateTime absolute) return DateTime.SpecifyKind(absolute, DateTimeKind.Utc);
        if (dueUtc is not DateTime due || task.ReminderMinutesBefore is not (>= 0 and <= 525600)) return null;
        var lead = TimeSpan.FromMinutes(task.ReminderMinutesBefore.Value);
        return due.Ticks < lead.Ticks ? null : due - lead;
    }
}

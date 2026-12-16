namespace TaskMate.Api.Services;

public sealed record TaskReminderEmailItem(
    Guid TaskId,
    string Title,
    string? CourseName,
    string? CourseColor,
    DateOnly DueDate,
    TimeOnly? DueTime,
    string Priority,
    bool IsOverdue,
    string TimeRemainingLabel);

public interface IEmailSender
{
    Task SendPasswordResetAsync(string email, string link, CancellationToken cancellationToken);
    Task SendVerificationEmailAsync(string recipientEmail, string recipientName, string verificationCode, CancellationToken cancellationToken);
    Task SendTaskReminderEmailAsync(string recipientEmail, string recipientName, IReadOnlyList<TaskReminderEmailItem> items, CancellationToken cancellationToken);
}

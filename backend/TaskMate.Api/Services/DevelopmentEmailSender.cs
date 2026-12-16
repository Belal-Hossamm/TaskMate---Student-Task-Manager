using Microsoft.Extensions.Options;

namespace TaskMate.Api.Services;

/// <summary>
/// A development-only email sender that logs verification codes to the console
/// instead of sending actual emails. Used when SMTP is not configured.
/// </summary>
public sealed class DevelopmentEmailSender(ILogger<DevelopmentEmailSender> logger) : IEmailSender
{
    // Store the most recent verification code per email for the auto-verify endpoint
    private static readonly Dictionary<string, string> _pendingCodes = new(StringComparer.OrdinalIgnoreCase);
    private static readonly object _lock = new();

    public static string? GetPendingCode(string email)
    {
        lock (_lock)
        {
            return _pendingCodes.TryGetValue(email.Trim(), out var code) ? code : null;
        }
    }

    public Task SendPasswordResetAsync(string email, string link, CancellationToken cancellationToken)
    {
        // AuthService permits console delivery only in Development.
        logger.LogWarning("Development reset link: {Link}", link);
        return Task.CompletedTask;
    }

    public Task SendVerificationEmailAsync(string recipientEmail, string recipientName, string verificationCode, CancellationToken cancellationToken)
    {
        lock (_lock)
        {
            _pendingCodes[recipientEmail.Trim()] = verificationCode;
        }

        logger.LogWarning("╔══════════════════════════════════════════════════════════╗");
        logger.LogWarning("║  DEV MODE — Email delivery is not configured.           ║");
        logger.LogWarning("║  Verification code for {Email}: {Code}        ║", recipientEmail, verificationCode);
        logger.LogWarning("╚══════════════════════════════════════════════════════════╝");

        return Task.CompletedTask;
    }

    public Task SendTaskReminderEmailAsync(string recipientEmail, string recipientName, IReadOnlyList<TaskReminderEmailItem> items, CancellationToken cancellationToken)
    {
        logger.LogWarning("DEV MODE — Task reminder email for {Email} ({Count} tasks): {Titles}",
            recipientEmail,
            items.Count,
            string.Join(", ", items.Select(i => $"{i.Title} [{i.TimeRemainingLabel}]")));

        return Task.CompletedTask;
    }
}

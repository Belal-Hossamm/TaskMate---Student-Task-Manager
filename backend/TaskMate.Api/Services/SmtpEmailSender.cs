using System.Net;
using System.Net.Mail;
using System.Text;
using Microsoft.Extensions.Options;

namespace TaskMate.Api.Services;

public sealed class EmailDeliveryException(string message, Exception? innerException = null) : Exception(message, innerException);

public sealed class SmtpEmailSender(IOptions<EmailOptions> options) : IEmailSender
{
    public Task SendPasswordResetAsync(string email, string link, CancellationToken cancellationToken)
    {
        var body = $"<p><a href=\"{WebUtility.HtmlEncode(link)}\">Reset your TaskMate password</a></p>" +
            "<p>This link is valid for 30 minutes. If you did not request it, ignore this email.</p>";
        return SendHtmlEmailAsync(email, "Reset your TaskMate password", body, "Password reset email unavailable.", cancellationToken);
    }

    public Task SendVerificationEmailAsync(string recipientEmail, string recipientName, string verificationCode, CancellationToken cancellationToken)
    {
        var subject = "TaskMate verification code";
        var body = $"<p>Hi {WebUtility.HtmlEncode(recipientName)},</p><p>Use this code to create your TaskMate account:</p><p style=\"font-size: 28px; font-weight: bold; letter-spacing: 6px;\">{verificationCode}</p><p>This code expires in 30 minutes. If you did not request this account, you can ignore this email.</p>";
        return SendHtmlEmailAsync(recipientEmail, subject, body, "The verification email could not be sent.", cancellationToken);
    }

    public Task SendTaskReminderEmailAsync(string recipientEmail, string recipientName, IReadOnlyList<TaskReminderEmailItem> items, CancellationToken cancellationToken)
    {
        var overdueCount = items.Count(i => i.IsOverdue);
        var upcomingCount = items.Count - overdueCount;
        var subject = overdueCount > 0 && upcomingCount > 0
            ? $"TaskMate Reminder: {overdueCount} overdue & {upcomingCount} due soon"
            : overdueCount > 0
                ? $"TaskMate Reminder: {overdueCount} overdue task{(overdueCount == 1 ? "" : "s")}"
                : $"TaskMate Reminder: {upcomingCount} task{(upcomingCount == 1 ? "" : "s")} due soon";

        var rows = new StringBuilder();
        foreach (var item in items)
        {
            var badgeBg = item.IsOverdue ? "#fee2e2" : "#eef2ff";
            var badgeColor = item.IsOverdue ? "#b91c1c" : "#4338ca";
            var dueText = item.DueTime.HasValue
                ? $"{item.DueDate:MMM dd, yyyy} at {item.DueTime.Value.ToString("h:mm tt", System.Globalization.CultureInfo.InvariantCulture)}"
                : $"{item.DueDate:MMM dd, yyyy}";
            var courseHtml = string.IsNullOrWhiteSpace(item.CourseName)
                ? string.Empty
                : $"<span style=\"display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;background:#f3f4f6;color:#374151;\">{WebUtility.HtmlEncode(item.CourseName)}</span>";

            rows.Append($@"
                <tr>
                  <td style=""padding:12px 14px;border-bottom:1px solid #e5e7eb;"">
                    <div style=""font-size:15px;font-weight:700;color:#111827;"">{WebUtility.HtmlEncode(item.Title)}{courseHtml}</div>
                    <div style=""margin-top:4px;font-size:13px;color:#6b7280;"">
                      Due: <strong>{WebUtility.HtmlEncode(dueText)}</strong> &middot; Priority: {WebUtility.HtmlEncode(item.Priority)}
                    </div>
                  </td>
                  <td style=""padding:12px 14px;border-bottom:1px solid #e5e7eb;text-align:right;white-space:nowrap;"">
                    <span style=""display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:{badgeBg};color:{badgeColor};"">{WebUtility.HtmlEncode(item.TimeRemainingLabel)}</span>
                  </td>
                </tr>");
        }

        var body = $@"
            <div style=""font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;"">
              <div style=""background:#6355ee;color:#ffffff;padding:20px 24px;"">
                <h2 style=""margin:0;font-size:20px;"">TaskMate Deadline Reminder</h2>
                <p style=""margin:6px 0 0;font-size:13px;opacity:0.9;"">Hi {WebUtility.HtmlEncode(recipientName)}, here are your tasks that need attention:</p>
              </div>
              <table style=""width:100%;border-collapse:collapse;"">{rows}</table>
              <div style=""padding:14px 24px;background:#f9fafb;font-size:12px;color:#6b7280;"">
                You can manage your email reminder preferences anytime in TaskMate Settings.
              </div>
            </div>";

        return SendHtmlEmailAsync(recipientEmail, subject, body, "The task reminder email could not be sent.", cancellationToken);
    }

    private async Task SendHtmlEmailAsync(string recipientEmail, string subject, string htmlBody, string errorMessage, CancellationToken cancellationToken)
    {
        var settings = options.Value;
        if (string.IsNullOrWhiteSpace(settings.Host) || string.IsNullOrWhiteSpace(settings.FromAddress))
        {
            throw new EmailDeliveryException("Email delivery has not been configured.");
        }

        try
        {
            using var message = new MailMessage(new MailAddress(settings.FromAddress, settings.FromName), new MailAddress(recipientEmail))
            {
                Subject = subject,
                Body = htmlBody,
                IsBodyHtml = true
            };
            using var client = new SmtpClient(settings.Host, settings.Port)
            {
                EnableSsl = settings.EnableSsl,
                UseDefaultCredentials = false,
                Credentials = string.IsNullOrWhiteSpace(settings.Username) ? CredentialCache.DefaultNetworkCredentials : new NetworkCredential(settings.Username, settings.Password)
            };
            await client.SendMailAsync(message).WaitAsync(cancellationToken);
        }
        catch (Exception exception) when (exception is SmtpException or InvalidOperationException or FormatException)
        {
            throw new EmailDeliveryException(errorMessage, exception);
        }
    }
}

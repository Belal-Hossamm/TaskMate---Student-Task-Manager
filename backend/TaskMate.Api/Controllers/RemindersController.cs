using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskMate.Api.Contracts;
using TaskMate.Api.Services;

namespace TaskMate.Api.Controllers;

public sealed record UpdateEmailReminderPreferencesRequest(bool Enabled, int HoursBeforeDue, string? TimeZoneId = null);

[ApiController]
[Authorize]
[Route("api/reminders")]
public sealed class RemindersController(
    ITaskService taskService,
    ITaskEmailReminderService emailReminderService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<ReminderResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ReminderResponse>>> GetReminders(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var reminders = await taskService.GetRemindersAsync(userId.Value, cancellationToken);
        return Ok(reminders);
    }

    [HttpGet("email-preferences")]
    [ProducesResponseType<EmailReminderPreferencesDto>(StatusCodes.Status200OK)]
    public ActionResult<EmailReminderPreferencesDto> GetEmailPreferences()
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        return Ok(emailReminderService.GetPreferences(userId.Value));
    }

    [HttpPut("email-preferences")]
    [ProducesResponseType<EmailReminderPreferencesDto>(StatusCodes.Status200OK)]
    public async Task<ActionResult<EmailReminderPreferencesDto>> UpdateEmailPreferences(
        [FromBody] UpdateEmailReminderPreferencesRequest request,
        CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var updated = await emailReminderService.UpdatePreferencesAsync(
            userId.Value,
            request.Enabled,
            request.HoursBeforeDue,
            cancellationToken, request.TimeZoneId);
        return Ok(updated);
    }

    [HttpPost("send-email")]
    [ProducesResponseType<EmailReminderSendResult>(StatusCodes.Status200OK)]
    public async Task<ActionResult<EmailReminderSendResult>> SendReminderEmailNow(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        try
        {
            var result = await emailReminderService.SendRemindersForUserAsync(userId.Value, cancellationToken);
            return Ok(result);
        }
        catch (EmailDeliveryException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    private Guid? GetUserId() =>
        Guid.TryParse(User.FindFirst("sub")?.Value, out var id) ? id : null;
}

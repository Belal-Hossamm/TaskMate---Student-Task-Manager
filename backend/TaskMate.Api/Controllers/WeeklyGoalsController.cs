using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskMate.Api.Contracts;
using TaskMate.Api.Repositories;

namespace TaskMate.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/goals")]
public sealed class WeeklyGoalsController(IWeeklyGoalRepository weeklyGoalRepository, TimeProvider timeProvider, TimeZoneInfo? zone = null) : ControllerBase
{
    [HttpGet("weekly")]
    [ProducesResponseType<WeeklyGoalResponse>(StatusCodes.Status200OK)]
    public async Task<ActionResult<WeeklyGoalResponse?>> GetCurrentGoal([FromQuery] string? weekStart, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var today = DateOnly.FromDateTime(TaskMate.Api.Domain.StudentTime.Local(timeProvider.GetUtcNow().UtcDateTime, zone));
        DateOnly start;
        if (!string.IsNullOrWhiteSpace(weekStart) && DateOnly.TryParse(weekStart, out var parsed))
        {
            start = parsed;
        }
        else
        {
            var diff = (7 + (int)today.DayOfWeek - (int)DayOfWeek.Sunday) % 7;
            start = today.AddDays(-diff);
        }

        var goal = await weeklyGoalRepository.GetCurrentGoalAsync(userId.Value, start, cancellationToken);
        return Ok(goal);
    }

    [HttpPost("weekly")]
    [ProducesResponseType<WeeklyGoalResponse>(StatusCodes.Status200OK)]
    public async Task<ActionResult<WeeklyGoalResponse>> SetWeeklyGoal(SetWeeklyGoalRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var today = DateOnly.FromDateTime(TaskMate.Api.Domain.StudentTime.Local(timeProvider.GetUtcNow().UtcDateTime, zone));
        DateOnly start;
        if (request.WeekStartDate.HasValue)
        {
            start = request.WeekStartDate.Value;
        }
        else
        {
            var diff = (7 + (int)today.DayOfWeek - (int)DayOfWeek.Sunday) % 7;
            start = today.AddDays(-diff);
        }

        var goal = await weeklyGoalRepository.SetGoalAsync(userId.Value, start, request.TargetTasksCount, cancellationToken);
        return Ok(goal);
    }

    private Guid? GetUserId() =>
        Guid.TryParse(User.FindFirst("sub")?.Value, out var id) ? id : null;
}

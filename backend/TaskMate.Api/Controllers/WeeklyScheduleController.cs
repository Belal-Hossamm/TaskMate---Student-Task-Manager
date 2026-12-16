using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;

namespace TaskMate.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/schedule")]
public sealed class WeeklyScheduleController(
    IWeeklyScheduleRepository scheduleRepository,
    TimeProvider timeProvider,
    ICourseRepository? courseRepository = null) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<WeeklyScheduleResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<WeeklyScheduleResponse>>> GetSchedule(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();
        return Ok(await scheduleRepository.GetAllAsync(userId.Value, cancellationToken));
    }

    [HttpPost]
    [ProducesResponseType<WeeklyScheduleResponse>(StatusCodes.Status201Created)]
    public async Task<ActionResult<WeeklyScheduleResponse>> CreateItem(CreateWeeklyScheduleRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        if (request.StartTime >= request.EndTime)
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Invalid schedule time.",
                Detail = "Start time must be before end time.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        if (request.CourseId is { } courseId && courseRepository is not null &&
            await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken) is null)
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Invalid course.",
                Detail = "The selected course was not found.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        var item = new WeeklyScheduleItem
        {
            UserId = userId.Value,
            CourseId = request.CourseId,
            Title = request.Title.Trim(),
            DayOfWeek = request.DayOfWeek,
            StartTime = request.StartTime,
            EndTime = request.EndTime,
            LocationOrLink = string.IsNullOrWhiteSpace(request.LocationOrLink) ? null : request.LocationOrLink.Trim(),
            CreatedAtUtc = timeProvider.GetUtcNow().UtcDateTime
        };

        await scheduleRepository.AddAsync(item, cancellationToken);
        var created = await scheduleRepository.FindByIdAsync(userId.Value, item.Id, cancellationToken);
        var response = new WeeklyScheduleResponse(
            created!.Id,
            created.Title,
            created.DayOfWeek,
            created.StartTime,
            created.EndTime,
            created.CourseId,
            created.Course?.Name,
            created.Course?.Color,
            created.LocationOrLink);

        return StatusCode(StatusCodes.Status201Created, response);
    }

    [HttpPut("{itemId:guid}")]
    [ProducesResponseType<WeeklyScheduleResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<WeeklyScheduleResponse>> UpdateItem(Guid itemId, UpdateWeeklyScheduleRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        if (request.StartTime >= request.EndTime)
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Invalid schedule time.",
                Detail = "Start time must be before end time.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        if (request.CourseId is { } courseId && courseRepository is not null &&
            await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken) is null)
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Invalid course.",
                Detail = "The selected course was not found.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        var item = await scheduleRepository.FindByIdAsync(userId.Value, itemId, cancellationToken);
        if (item is null) return NotFound();

        item.Title = request.Title.Trim();
        item.CourseId = request.CourseId;
        item.DayOfWeek = request.DayOfWeek;
        item.StartTime = request.StartTime;
        item.EndTime = request.EndTime;
        item.LocationOrLink = string.IsNullOrWhiteSpace(request.LocationOrLink) ? null : request.LocationOrLink.Trim();

        await scheduleRepository.SaveChangesAsync(cancellationToken);
        var updated = await scheduleRepository.FindByIdAsync(userId.Value, itemId, cancellationToken);
        var response = new WeeklyScheduleResponse(
            updated!.Id,
            updated.Title,
            updated.DayOfWeek,
            updated.StartTime,
            updated.EndTime,
            updated.CourseId,
            updated.Course?.Name,
            updated.Course?.Color,
            updated.LocationOrLink);

        return Ok(response);
    }

    [HttpDelete("{itemId:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteItem(Guid itemId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var item = await scheduleRepository.FindByIdAsync(userId.Value, itemId, cancellationToken);
        if (item is null) return NotFound();

        await scheduleRepository.DeleteAsync(item, cancellationToken);
        return NoContent();
    }

    private Guid? GetUserId() =>
        Guid.TryParse(User.FindFirst("sub")?.Value, out var id) ? id : null;
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;

namespace TaskMate.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/courses")]
public sealed class CoursesController(ICourseRepository courseRepository, TimeProvider timeProvider) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<CourseResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<CourseResponse>>> GetCourses(CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();
        return Ok(await courseRepository.GetAllAsync(userId.Value, cancellationToken));
    }

    [HttpGet("{courseId:guid}")]
    [ProducesResponseType<CourseResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<CourseResponse>> GetCourse(Guid courseId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();
        var course = await courseRepository.GetCourseResponseAsync(userId.Value, courseId, cancellationToken);
        return course is null ? NotFound() : Ok(course);
    }

    [HttpPost]
    [ProducesResponseType<CourseResponse>(StatusCodes.Status201Created)]
    public async Task<ActionResult<CourseResponse>> CreateCourse(CreateCourseRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var course = new Course
        {
            UserId = userId.Value,
            Name = request.Name.Trim(),
            Code = request.Code.Trim().ToUpperInvariant(),
            Color = request.Color.Trim(),
            InstructorName = string.IsNullOrWhiteSpace(request.InstructorName) ? null : request.InstructorName.Trim(),
            CreatedAtUtc = timeProvider.GetUtcNow().UtcDateTime
        };

        await courseRepository.AddAsync(course, cancellationToken);
        var response = await courseRepository.GetCourseResponseAsync(userId.Value, course.Id, cancellationToken);
        return CreatedAtAction(nameof(GetCourse), new { courseId = course.Id }, response);
    }

    [HttpPut("{courseId:guid}")]
    [ProducesResponseType<CourseResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<CourseResponse>> UpdateCourse(Guid courseId, UpdateCourseRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var course = await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken);
        if (course is null) return NotFound();

        course.Name = request.Name.Trim();
        course.Code = request.Code.Trim().ToUpperInvariant();
        course.Color = request.Color.Trim();
        course.InstructorName = string.IsNullOrWhiteSpace(request.InstructorName) ? null : request.InstructorName.Trim();

        await courseRepository.SaveChangesAsync(cancellationToken);
        var response = await courseRepository.GetCourseResponseAsync(userId.Value, course.Id, cancellationToken);
        return Ok(response);
    }

    [HttpDelete("{courseId:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteCourse(Guid courseId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var course = await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken);
        if (course is null) return NotFound();

        await courseRepository.DeleteAsync(course, cancellationToken);
        return NoContent();
    }

    private Guid? GetUserId() =>
        Guid.TryParse(User.FindFirst("sub")?.Value, out var id) ? id : null;
}

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;
using TaskMate.Api.Services;

namespace TaskMate.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/tasks")]
public sealed class TasksController(
    ITaskService taskService,
    IWebHostEnvironment? environment = null,
    ITaskEmailReminderService? emailReminderService = null,
    ICourseRepository? courseRepository = null,
    ILogger<TasksController>? logger = null) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<PagedResult<TaskResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<PagedResult<TaskResponse>>> GetTasks(
        [FromQuery] TaskState? status,
        [FromQuery] TaskCategory? category,
        [FromQuery] TaskPriority? priority,
        [FromQuery] string? search,
        [FromQuery] DateOnly? dueFrom,
        [FromQuery] DateOnly? dueThrough,
        [FromQuery] bool excludeCompleted = false,
        [FromQuery] Guid? courseId = null,
        [FromQuery] string? sortBy = null,
        [FromQuery] string? sortOrder = null,
        [FromQuery] string? filterView = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        CancellationToken cancellationToken = default)
    {
        if (page < 1 || pageSize is < 1 or > 100 || (search?.Length ?? 0) > 120 ||
            (dueFrom is not null && dueThrough is not null && dueFrom > dueThrough))
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Invalid task query.",
                Detail = "Page must be at least 1, pageSize must be between 1 and 100, search must be 120 characters or fewer, and dueFrom cannot be after dueThrough.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        var userId = GetUserId();
        if (userId is null)
        {
            return Unauthorized();
        }
        var query = new TaskQuery(status, category, priority, search, dueFrom, dueThrough, excludeCompleted, page, pageSize, courseId, sortBy, sortOrder, filterView);
        return Ok(await taskService.GetTasksAsync(userId.Value, query, cancellationToken));
    }

    [HttpGet("{taskId:guid}")]
    [ProducesResponseType<TaskResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> GetTask(Guid taskId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null)
        {
            return Unauthorized();
        }
        var task = await taskService.GetTaskAsync(userId.Value, taskId, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    [HttpPost]
    [ProducesResponseType<TaskResponse>(StatusCodes.Status201Created)]
    public async Task<ActionResult<TaskResponse>> CreateTask(CreateTaskRequest request, CancellationToken cancellationToken)
    {
        if (!HasValidDateRange(request.StartDate, request.DueDate))
        {
            return InvalidDateRange();
        }

        if (!IsValidUrl(request.AttachmentUrl))
        {
            return InvalidUrl();
        }

        var userId = GetUserId();
        if (userId is null)
        {
            return Unauthorized();
        }
        if (request.CourseId is { } courseId && courseRepository is not null &&
            await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken) is null)
        {
            return InvalidCourse();
        }
        var task = await taskService.CreateTaskAsync(userId.Value, request, cancellationToken);
        emailReminderService?.TriggerCheck();
        return CreatedAtAction(nameof(GetTask), new { taskId = task.Id }, task);
    }

    [HttpPut("{taskId:guid}")]
    [ProducesResponseType<TaskResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> UpdateTask(Guid taskId, UpdateTaskRequest request, CancellationToken cancellationToken)
    {
        if (!HasValidDateRange(request.StartDate, request.DueDate))
        {
            return InvalidDateRange();
        }

        if (!IsValidUrl(request.AttachmentUrl))
        {
            return InvalidUrl();
        }

        var userId = GetUserId();
        if (userId is null)
        {
            return Unauthorized();
        }
        if (request.CourseId is { } courseId && courseRepository is not null &&
            await courseRepository.FindByIdAsync(userId.Value, courseId, cancellationToken) is null)
        {
            return InvalidCourse();
        }
        var task = await taskService.UpdateTaskAsync(userId.Value, taskId, request, cancellationToken);
        if (task is not null) emailReminderService?.TriggerCheck();
        return task is null ? NotFound() : Ok(task);
    }

    [HttpDelete("{taskId:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteTask(Guid taskId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null)
        {
            return Unauthorized();
        }
        var attachment = await taskService.GetAttachmentFileAsync(userId.Value, taskId, cancellationToken);
        if (!await taskService.DeleteTaskAsync(userId.Value, taskId, cancellationToken)) return NotFound();
        if (attachment?.StoredName is string stored &&
            stored.StartsWith($"{taskId:N}_", StringComparison.OrdinalIgnoreCase) && Path.GetFileName(stored) == stored)
        {
            try
            {
                System.IO.File.Delete(Path.Combine(GetUploadsDirectory(), stored));
            }
            catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
            {
                logger?.LogWarning("Attachment cleanup required for deleted task {TaskId}.", taskId);
            }
        }
        return NoContent();
    }

    // Subtasks
    [HttpPost("{taskId:guid}/subtasks")]
    [ProducesResponseType<SubtaskResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<SubtaskResponse>> AddSubtask(Guid taskId, CreateSubtaskRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var subtask = await taskService.AddSubtaskAsync(userId.Value, taskId, request, cancellationToken);
        return subtask is null ? NotFound() : StatusCode(StatusCodes.Status201Created, subtask);
    }

    [HttpPut("{taskId:guid}/subtasks/{subtaskId:guid}")]
    [ProducesResponseType<SubtaskResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<SubtaskResponse>> UpdateSubtask(Guid taskId, Guid subtaskId, UpdateSubtaskRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var subtask = await taskService.UpdateSubtaskAsync(userId.Value, taskId, subtaskId, request, cancellationToken);
        return subtask is null ? NotFound() : Ok(subtask);
    }

    [HttpDelete("{taskId:guid}/subtasks/{subtaskId:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteSubtask(Guid taskId, Guid subtaskId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var deleted = await taskService.DeleteSubtaskAsync(userId.Value, taskId, subtaskId, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    // Pomodoro
    [HttpPost("{taskId:guid}/pomodoro")]
    [ProducesResponseType<TaskResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> LogPomodoro(Guid taskId, [FromBody] LogPomodoroSessionRequest request, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var task = await taskService.LogPomodoroAsync(userId.Value, taskId, request.Minutes, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    // File Attachments (PDF / Images)
    [HttpPost("{taskId:guid}/attachment")]
    [RequestSizeLimit(10 * 1024 * 1024)]
    [ProducesResponseType<TaskResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> UploadAttachment(Guid taskId, IFormFile? file, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();
        if (file is null || file.Length == 0)
        {
            return BadRequest(new ProblemDetails { Title = "Please select a file to upload.", Status = StatusCodes.Status400BadRequest });
        }
        if (file.Length > 10 * 1024 * 1024)
        {
            return BadRequest(new ProblemDetails { Title = "File size must be 10 MB or smaller.", Status = StatusCodes.Status400BadRequest });
        }

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        var allowed = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { ".pdf", ".png", ".jpg", ".jpeg", ".webp" };
        if (!allowed.Contains(ext))
        {
            return BadRequest(new ProblemDetails { Title = "Only PDF, PNG, JPG, or WEBP files are supported.", Status = StatusCodes.Status400BadRequest });
        }

        var uploadsDir = GetUploadsDirectory();
        Directory.CreateDirectory(uploadsDir);

        var existing = await taskService.GetAttachmentFileAsync(userId.Value, taskId, cancellationToken);
        var storedName = $"{taskId:N}_{Guid.NewGuid():N}{ext}";
        var fullPath = Path.Combine(uploadsDir, storedName);

        await using (var stream = new FileStream(fullPath, FileMode.Create))
        {
            await file.CopyToAsync(stream, cancellationToken);
        }

        var contentType = ext switch
        {
            ".pdf" => "application/pdf",
            ".png" => "image/png",
            ".webp" => "image/webp",
            _ => "image/jpeg"
        };

        var safeFileName = Path.GetFileName(file.FileName);
        if (safeFileName.Length > 200) safeFileName = safeFileName[^200..];

        var updated = await taskService.SetAttachmentFileAsync(userId.Value, taskId, safeFileName, contentType, storedName, cancellationToken);
        if (updated is null)
        {
            if (System.IO.File.Exists(fullPath)) System.IO.File.Delete(fullPath);
            return NotFound();
        }

        if (!string.IsNullOrWhiteSpace(existing?.StoredName))
        {
            var oldPath = Path.Combine(uploadsDir, existing.Value.StoredName);
            if (System.IO.File.Exists(oldPath)) System.IO.File.Delete(oldPath);
        }

        return Ok(updated);
    }

    [HttpGet("{taskId:guid}/attachment")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DownloadAttachment(Guid taskId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var info = await taskService.GetAttachmentFileAsync(userId.Value, taskId, cancellationToken);
        if (info is null || string.IsNullOrWhiteSpace(info.Value.StoredName)) return NotFound();

        var fullPath = Path.Combine(GetUploadsDirectory(), info.Value.StoredName);
        if (!System.IO.File.Exists(fullPath)) return NotFound();

        return PhysicalFile(fullPath, info.Value.ContentType ?? "application/octet-stream", info.Value.FileName ?? "attachment");
    }

    [HttpDelete("{taskId:guid}/attachment")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DeleteAttachment(Guid taskId, CancellationToken cancellationToken)
    {
        var userId = GetUserId();
        if (userId is null) return Unauthorized();

        var (deleted, previousStoredName) = await taskService.RemoveAttachmentFileAsync(userId.Value, taskId, cancellationToken);
        if (!deleted) return NotFound();

        if (!string.IsNullOrWhiteSpace(previousStoredName))
        {
            var fullPath = Path.Combine(GetUploadsDirectory(), previousStoredName);
            if (System.IO.File.Exists(fullPath)) System.IO.File.Delete(fullPath);
        }

        return NoContent();
    }

    private string GetUploadsDirectory() =>
        Path.Combine(environment?.ContentRootPath ?? AppContext.BaseDirectory, "App_Data", "uploads");

    private Guid? GetUserId() =>
        Guid.TryParse(User.FindFirst("sub")?.Value, out var parsedId) ? parsedId : null;

    private static bool HasValidDateRange(DateOnly? start, DateOnly? due) =>
        start is null || due is null || start <= due;

    private static bool IsValidUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return true;
        return Uri.TryCreate(url.Trim(), UriKind.Absolute, out var uri) &&
               (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps);
    }

    private BadRequestObjectResult InvalidDateRange() =>
        BadRequest(new ProblemDetails
        {
            Title = "Invalid task date range.",
            Detail = "startDate cannot be later than dueDate.",
            Status = StatusCodes.Status400BadRequest
        });

    private BadRequestObjectResult InvalidUrl() =>
        BadRequest(new ProblemDetails
        {
            Title = "Invalid attachment URL.",
            Detail = "Attachment URL must be a valid HTTP or HTTPS link.",
            Status = StatusCodes.Status400BadRequest
        });

    private BadRequestObjectResult InvalidCourse() =>
        BadRequest(new ProblemDetails
        {
            Title = "Invalid course.",
            Detail = "The selected course was not found.",
            Status = StatusCodes.Status400BadRequest
        });
}

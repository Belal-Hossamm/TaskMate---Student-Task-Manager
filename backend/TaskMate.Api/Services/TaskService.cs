using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;

namespace TaskMate.Api.Services;

public sealed class TaskService(ITaskRepository tasks, TimeProvider timeProvider) : ITaskService
{
    public async Task<PagedResult<TaskResponse>> GetTasksAsync(Guid userId, TaskQuery query, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await tasks.FindPageAsync(userId, query, cancellationToken);
        var responses = items.Select(ToResponse).ToArray();
        var totalPages = totalCount == 0 ? 0 : (int)Math.Ceiling((double)totalCount / query.PageSize);
        return new PagedResult<TaskResponse>(responses, query.Page, query.PageSize, totalCount, totalPages);
    }

    public async Task<TaskResponse?> GetTaskAsync(Guid userId, Guid taskId, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        return task is null ? null : ToResponse(task);
    }

    public async Task<TaskResponse> CreateTaskAsync(Guid userId, CreateTaskRequest request, CancellationToken cancellationToken)
    {
        var now = timeProvider.GetUtcNow().UtcDateTime;
        var task = new TaskItem
        {
            UserId = userId,
            CourseId = request.CourseId,
            Title = request.Title.Trim(),
            Description = NormalizeDescription(request.Description),
            StartDate = request.StartDate,
            DueDate = request.DueDate,
            DueTime = request.DueTime,
            Priority = request.Priority,
            Status = request.Status,
            CompletedAtUtc = request.Status == TaskState.Completed ? now : null,
            Category = request.Category,
            AttachmentUrl = NormalizeUrl(request.AttachmentUrl),
            EstimatedMinutes = request.EstimatedMinutes,
            ReminderMinutesBefore = request.ReminderMinutesBefore,
            ReminderDateTime = request.ReminderDateTime?.ToUniversalTime(),
            ExpectedGrade = request.ExpectedGrade,
            ActualGrade = request.ActualGrade,
            CreatedAtUtc = now,
            UpdatedAtUtc = now
        };
        await tasks.AddAsync(task, cancellationToken);
        return ToResponse(task);
    }

    public async Task<TaskResponse?> UpdateTaskAsync(Guid userId, Guid taskId, UpdateTaskRequest request, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null)
        {
            return null;
        }

        task.CourseId = request.CourseId;
        task.Title = request.Title.Trim();
        task.Description = NormalizeDescription(request.Description);
        task.StartDate = request.StartDate;
        task.DueDate = request.DueDate;
        task.DueTime = request.DueTime;
        task.Priority = request.Priority;
        SetStatus(task, request.Status);
        task.Category = request.Category;
        task.AttachmentUrl = NormalizeUrl(request.AttachmentUrl);
        task.EstimatedMinutes = request.EstimatedMinutes;
        task.ReminderMinutesBefore = request.ReminderMinutesBefore;
        task.ReminderDateTime = request.ReminderDateTime?.ToUniversalTime();
        task.ExpectedGrade = request.ExpectedGrade;
        task.ActualGrade = request.ActualGrade;
        task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;

        await tasks.SaveChangesAsync(cancellationToken);
        return ToResponse(task);
    }

    public async Task<bool> DeleteTaskAsync(Guid userId, Guid taskId, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null)
        {
            return false;
        }
        await tasks.DeleteAsync(task, cancellationToken);
        return true;
    }

    public Task<DashboardResponse> GetDashboardAsync(Guid userId, DateOnly today, CancellationToken cancellationToken) =>
        tasks.GetDashboardAsync(userId, today, cancellationToken);

    public Task<IReadOnlyList<ReminderResponse>> GetRemindersAsync(Guid userId, CancellationToken cancellationToken) =>
        tasks.GetRemindersAsync(userId, timeProvider.GetUtcNow().UtcDateTime, cancellationToken);

    public async Task<SubtaskResponse?> AddSubtaskAsync(Guid userId, Guid taskId, CreateSubtaskRequest request, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null) return null;

        var subtask = new Subtask
        {
            TaskId = taskId,
            Title = request.Title.Trim(),
            IsCompleted = false,
            CreatedAtUtc = timeProvider.GetUtcNow().UtcDateTime
        };

        await tasks.AddSubtaskAsync(subtask, cancellationToken);

        // Update parent task updated time and state if needed
        task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
        if (task.Status == TaskState.Completed)
        {
            SetStatus(task, TaskState.InProgress);
        }
        await tasks.SaveChangesAsync(cancellationToken);

        return new SubtaskResponse(subtask.Id, subtask.TaskId, subtask.Title, subtask.IsCompleted, subtask.CreatedAtUtc);
    }

    public async Task<SubtaskResponse?> UpdateSubtaskAsync(Guid userId, Guid taskId, Guid subtaskId, UpdateSubtaskRequest request, CancellationToken cancellationToken)
    {
        var subtask = await tasks.FindSubtaskByIdAsync(userId, taskId, subtaskId, cancellationToken);
        if (subtask is null) return null;

        subtask.Title = request.Title.Trim();
        subtask.IsCompleted = request.IsCompleted;

        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is not null)
        {
            task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
            var allSubs = task.Subtasks.ToList();
            var totalCount = allSubs.Count;
            var completedCount = allSubs.Count(s => s.Id == subtaskId ? request.IsCompleted : s.IsCompleted);

            if (totalCount > 0 && completedCount == totalCount)
            {
                SetStatus(task, TaskState.Completed);
            }
            else if (task.Status == TaskState.Completed && completedCount < totalCount)
            {
                SetStatus(task, TaskState.InProgress);
            }
        }

        await tasks.SaveChangesAsync(cancellationToken);
        return new SubtaskResponse(subtask.Id, subtask.TaskId, subtask.Title, subtask.IsCompleted, subtask.CreatedAtUtc);
    }

    public async Task<bool> DeleteSubtaskAsync(Guid userId, Guid taskId, Guid subtaskId, CancellationToken cancellationToken)
    {
        var subtask = await tasks.FindSubtaskByIdAsync(userId, taskId, subtaskId, cancellationToken);
        if (subtask is null) return false;

        await tasks.DeleteSubtaskAsync(subtask, cancellationToken);

        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is not null)
        {
            task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
            var remainingSubs = task.Subtasks.Where(s => s.Id != subtaskId).ToList();
            if (remainingSubs.Count > 0 && remainingSubs.All(s => s.IsCompleted))
            {
                SetStatus(task, TaskState.Completed);
            }
            await tasks.SaveChangesAsync(cancellationToken);
        }

        return true;
    }

    public async Task<TaskResponse?> LogPomodoroAsync(Guid userId, Guid taskId, int minutes, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null) return null;

        task.PomodoroSessionsCount += 1;
        task.PomodoroMinutesSpent += minutes;
        task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
        await tasks.SaveChangesAsync(cancellationToken);

        return ToResponse(task);
    }

    public async Task<TaskResponse?> SetAttachmentFileAsync(Guid userId, Guid taskId, string fileName, string contentType, string storedName, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null) return null;

        task.AttachmentFileName = fileName;
        task.AttachmentContentType = contentType;
        task.AttachmentStoredName = storedName;
        task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
        await tasks.SaveChangesAsync(cancellationToken);
        return ToResponse(task);
    }

    public async Task<(string? StoredName, string? FileName, string? ContentType)?> GetAttachmentFileAsync(Guid userId, Guid taskId, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null || string.IsNullOrWhiteSpace(task.AttachmentStoredName)) return null;
        return (task.AttachmentStoredName, task.AttachmentFileName, task.AttachmentContentType);
    }

    public async Task<(bool Deleted, string? PreviousStoredName)> RemoveAttachmentFileAsync(Guid userId, Guid taskId, CancellationToken cancellationToken)
    {
        var task = await tasks.FindByIdAsync(userId, taskId, cancellationToken);
        if (task is null) return (false, null);

        var prev = task.AttachmentStoredName;
        task.AttachmentFileName = null;
        task.AttachmentContentType = null;
        task.AttachmentStoredName = null;
        task.UpdatedAtUtc = timeProvider.GetUtcNow().UtcDateTime;
        await tasks.SaveChangesAsync(cancellationToken);
        return (true, prev);
    }

    private static string? NormalizeDescription(string? description) =>
        string.IsNullOrWhiteSpace(description) ? null : description.Trim();

    private static string? NormalizeUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return null;
        var trimmed = url.Trim();
        if (Uri.TryCreate(trimmed, UriKind.Absolute, out var uri) &&
            (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps))
        {
            return trimmed;
        }
        return null;
    }

    private void SetStatus(TaskItem task, TaskState status)
    {
        if (task.Status == status) return;
        task.Status = status;
        task.CompletedAtUtc = status == TaskState.Completed ? timeProvider.GetUtcNow().UtcDateTime : null;
    }

    public static TaskResponse ToResponse(TaskItem task)
    {
        var subs = (task.Subtasks ?? []).Select(s => new SubtaskResponse(s.Id, s.TaskId, s.Title, s.IsCompleted, s.CreatedAtUtc)).ToList();
        double progress;
        if (subs.Count > 0)
        {
            var done = subs.Count(s => s.IsCompleted);
            progress = Math.Round((double)done / subs.Count * 100, 1);
        }
        else
        {
            progress = task.Status == TaskState.Completed ? 100 : task.Status == TaskState.InProgress ? 50 : 0;
        }

        return new TaskResponse(
            task.Id,
            task.Title,
            task.Description,
            task.StartDate,
            task.DueDate,
            task.DueTime,
            task.Priority,
            task.Status,
            task.Category,
            task.CourseId,
            task.Course?.Name,
            task.Course?.Color,
            task.AttachmentUrl,
            task.AttachmentFileName,
            task.AttachmentContentType,
            task.EstimatedMinutes,
            task.ReminderMinutesBefore,
            task.ReminderDateTime is DateTime reminder ? DateTime.SpecifyKind(reminder, DateTimeKind.Utc) : null,
            task.ExpectedGrade,
            task.ActualGrade,
            task.PomodoroSessionsCount,
            task.PomodoroMinutesSpent,
            subs,
            progress,
            task.CreatedAtUtc,
            task.UpdatedAtUtc,
            task.CompletedAtUtc is DateTime completed ? DateTime.SpecifyKind(completed, DateTimeKind.Utc) : null);
    }
}

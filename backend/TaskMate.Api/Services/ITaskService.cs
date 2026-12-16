using TaskMate.Api.Contracts;

namespace TaskMate.Api.Services;

public interface ITaskService
{
    Task<PagedResult<TaskResponse>> GetTasksAsync(Guid userId, TaskQuery query, CancellationToken cancellationToken);
    Task<TaskResponse?> GetTaskAsync(Guid userId, Guid taskId, CancellationToken cancellationToken);
    Task<TaskResponse> CreateTaskAsync(Guid userId, CreateTaskRequest request, CancellationToken cancellationToken);
    Task<TaskResponse?> UpdateTaskAsync(Guid userId, Guid taskId, UpdateTaskRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteTaskAsync(Guid userId, Guid taskId, CancellationToken cancellationToken);
    Task<DashboardResponse> GetDashboardAsync(Guid userId, DateOnly today, CancellationToken cancellationToken);
    Task<IReadOnlyList<ReminderResponse>> GetRemindersAsync(Guid userId, CancellationToken cancellationToken);
    Task<SubtaskResponse?> AddSubtaskAsync(Guid userId, Guid taskId, CreateSubtaskRequest request, CancellationToken cancellationToken);
    Task<SubtaskResponse?> UpdateSubtaskAsync(Guid userId, Guid taskId, Guid subtaskId, UpdateSubtaskRequest request, CancellationToken cancellationToken);
    Task<bool> DeleteSubtaskAsync(Guid userId, Guid taskId, Guid subtaskId, CancellationToken cancellationToken);
    Task<TaskResponse?> LogPomodoroAsync(Guid userId, Guid taskId, int minutes, CancellationToken cancellationToken);
    Task<TaskResponse?> SetAttachmentFileAsync(Guid userId, Guid taskId, string fileName, string contentType, string storedName, CancellationToken cancellationToken);
    Task<(string? StoredName, string? FileName, string? ContentType)?> GetAttachmentFileAsync(Guid userId, Guid taskId, CancellationToken cancellationToken);
    Task<(bool Deleted, string? PreviousStoredName)> RemoveAttachmentFileAsync(Guid userId, Guid taskId, CancellationToken cancellationToken);
}

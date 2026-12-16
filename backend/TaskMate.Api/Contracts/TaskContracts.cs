using System.ComponentModel.DataAnnotations;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Contracts;

public sealed record CreateTaskRequest(
    [param: Required, StringLength(120, MinimumLength = 1)] string Title,
    [param: StringLength(5000)] string? Description = null,
    DateOnly? StartDate = null,
    DateOnly? DueDate = null,
    TimeOnly? DueTime = null,
    [param: EnumDataType(typeof(TaskPriority))] TaskPriority Priority = TaskPriority.Medium,
    [param: EnumDataType(typeof(TaskState))] TaskState Status = TaskState.ToDo,
    [param: EnumDataType(typeof(TaskCategory))] TaskCategory Category = TaskCategory.Assignment,
    Guid? CourseId = null,
    [param: StringLength(1000)] string? AttachmentUrl = null,
    [param: Range(0, 525600)] int? ReminderMinutesBefore = null,
    DateTime? ReminderDateTime = null,
    [param: Range(0, 100)] decimal? ExpectedGrade = null,
    [param: Range(0, 100)] decimal? ActualGrade = null,
    [param: Range(5, 1440)] int? EstimatedMinutes = null);

public sealed record UpdateTaskRequest(
    [param: Required, StringLength(120, MinimumLength = 1)] string Title,
    [param: StringLength(5000)] string? Description,
    DateOnly? StartDate,
    DateOnly? DueDate,
    TimeOnly? DueTime,
    [param: EnumDataType(typeof(TaskPriority))] TaskPriority Priority,
    [param: EnumDataType(typeof(TaskState))] TaskState Status,
    [param: EnumDataType(typeof(TaskCategory))] TaskCategory Category,
    Guid? CourseId = null,
    [param: StringLength(1000)] string? AttachmentUrl = null,
    [param: Range(0, 525600)] int? ReminderMinutesBefore = null,
    DateTime? ReminderDateTime = null,
    [param: Range(0, 100)] decimal? ExpectedGrade = null,
    [param: Range(0, 100)] decimal? ActualGrade = null,
    [param: Range(5, 1440)] int? EstimatedMinutes = null);

public sealed record TaskQuery(
    TaskState? Status,
    TaskCategory? Category,
    TaskPriority? Priority,
    string? Search,
    DateOnly? DueFrom = null,
    DateOnly? DueThrough = null,
    bool ExcludeCompleted = false,
    int Page = 1,
    int PageSize = 20,
    Guid? CourseId = null,
    string? SortBy = null,
    string? SortOrder = null,
    string? FilterView = null);

public sealed record TaskResponse(
    Guid Id,
    string Title,
    string? Description,
    DateOnly? StartDate,
    DateOnly? DueDate,
    TimeOnly? DueTime,
    TaskPriority Priority,
    TaskState Status,
    TaskCategory Category,
    Guid? CourseId,
    string? CourseName,
    string? CourseColor,
    string? AttachmentUrl,
    string? AttachmentFileName,
    string? AttachmentContentType,
    int? EstimatedMinutes,
    int? ReminderMinutesBefore,
    DateTime? ReminderDateTime,
    decimal? ExpectedGrade,
    decimal? ActualGrade,
    int PomodoroSessionsCount,
    int PomodoroMinutesSpent,
    IReadOnlyList<SubtaskResponse> Subtasks,
    double ProgressPercent,
    DateTime CreatedAtUtc,
    DateTime UpdatedAtUtc,
    DateTime? CompletedAtUtc);

public sealed record PagedResult<T>(
    IReadOnlyList<T> Items,
    int Page,
    int PageSize,
    int TotalCount,
    int TotalPages);

public sealed record DashboardResponse(
    DateOnly Today,
    int TotalTasks,
    int CompletedTasks,
    int UpcomingDeadlines,
    int OverdueTasks,
    int TodayTasks,
    int ThisWeekTasks,
    double CompletionPercent,
    IReadOnlyList<CourseStatsResponse> CoursesStats,
    IReadOnlyList<DailyCompletionStat> WeeklyCompletions,
    IReadOnlyList<PriorityStat> PriorityStats,
    GradesSummaryResponse GradesSummary,
    WeeklyGoalResponse? CurrentWeeklyGoal);

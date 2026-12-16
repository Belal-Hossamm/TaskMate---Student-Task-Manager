using System.ComponentModel.DataAnnotations;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Contracts;

public sealed record CreateCourseRequest(
    [param: Required, StringLength(100, MinimumLength = 1)] string Name,
    [param: Required, StringLength(30, MinimumLength = 1)] string Code,
    [param: Required, StringLength(20)] string Color,
    [param: StringLength(100)] string? InstructorName = null);

public sealed record UpdateCourseRequest(
    [param: Required, StringLength(100, MinimumLength = 1)] string Name,
    [param: Required, StringLength(30, MinimumLength = 1)] string Code,
    [param: Required, StringLength(20)] string Color,
    [param: StringLength(100)] string? InstructorName = null);

public sealed record CourseResponse(
    Guid Id,
    string Name,
    string Code,
    string Color,
    string? InstructorName,
    int TotalTasks,
    int CompletedTasks,
    double CompletionPercent,
    decimal? AverageGrade,
    DateTime CreatedAtUtc);

public sealed record CreateSubtaskRequest(
    [param: Required, StringLength(200, MinimumLength = 1)] string Title);

public sealed record UpdateSubtaskRequest(
    [param: Required, StringLength(200, MinimumLength = 1)] string Title,
    bool IsCompleted);

public sealed record SubtaskResponse(
    Guid Id,
    Guid TaskId,
    string Title,
    bool IsCompleted,
    DateTime CreatedAtUtc);

public sealed record CreateWeeklyScheduleRequest(
    [param: Required, StringLength(100, MinimumLength = 1)] string Title,
    DayOfWeek DayOfWeek,
    TimeOnly StartTime,
    TimeOnly EndTime,
    Guid? CourseId = null,
    [param: StringLength(200)] string? LocationOrLink = null);

public sealed record UpdateWeeklyScheduleRequest(
    [param: Required, StringLength(100, MinimumLength = 1)] string Title,
    DayOfWeek DayOfWeek,
    TimeOnly StartTime,
    TimeOnly EndTime,
    Guid? CourseId = null,
    [param: StringLength(200)] string? LocationOrLink = null);

public sealed record WeeklyScheduleResponse(
    Guid Id,
    string Title,
    DayOfWeek DayOfWeek,
    TimeOnly StartTime,
    TimeOnly EndTime,
    Guid? CourseId,
    string? CourseName,
    string? CourseColor,
    string? LocationOrLink);

public sealed record SetWeeklyGoalRequest(
    [param: Range(1, 100)] int TargetTasksCount,
    DateOnly? WeekStartDate = null);

public sealed record WeeklyGoalResponse(
    Guid Id,
    DateOnly WeekStartDate,
    int TargetTasksCount,
    int CompletedTasksCount,
    double CompletionPercent);

public sealed record LogPomodoroSessionRequest(
    [param: Range(1, 240)] int Minutes = 25);

public sealed record ReminderResponse(
    Guid TaskId,
    string Title,
    Guid? CourseId,
    string? CourseName,
    string? CourseColor,
    DateOnly? DueDate,
    TimeOnly? DueTime,
    DateTime ReminderDateTime,
    bool IsDue,
    bool IsOverdue = false);

public sealed record CourseStatsResponse(
    Guid Id,
    string Name,
    string Code,
    string Color,
    int TotalTasks,
    int CompletedTasks,
    double CompletionPercent,
    decimal? AverageGrade);

public sealed record DailyCompletionStat(
    DateOnly Date,
    string DayName,
    int CompletedCount);

public sealed record PriorityStat(
    TaskPriority Priority,
    int IncompleteCount,
    int TotalCount);

public sealed record GradesSummaryResponse(
    decimal? OverallAverageGrade,
    int GradedTasksCount,
    IReadOnlyList<CourseGradeSummary> CourseGrades);

public sealed record CourseGradeSummary(
    Guid CourseId,
    string CourseName,
    string CourseCode,
    string CourseColor,
    decimal AverageGrade,
    int GradedCount);

using Microsoft.EntityFrameworkCore;
using TaskMate.Api.Contracts;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public sealed class TaskRepository(TaskMateDbContext dbContext, IWeeklyGoalRepository weeklyGoalRepository, TimeZoneInfo? zone = null) : ITaskRepository
{
    public async Task<(IReadOnlyList<TaskItem> Items, int TotalCount)> FindPageAsync(
        Guid userId,
        TaskQuery query,
        CancellationToken cancellationToken)
    {
        var tasks = dbContext.Tasks
            .AsNoTracking()
            .Include(t => t.Course)
            .Include(t => t.Subtasks)
            .Where(task => task.UserId == userId);

        if (query.Status is { } status)
        {
            tasks = tasks.Where(task => task.Status == status);
        }
        if (query.Category is { } category)
        {
            tasks = tasks.Where(task => task.Category == category);
        }
        if (query.Priority is { } priority)
        {
            tasks = tasks.Where(task => task.Priority == priority);
        }
        if (query.CourseId is { } courseId)
        {
            tasks = tasks.Where(task => task.CourseId == courseId);
        }
        if (query.DueFrom is { } dueFrom)
        {
            tasks = tasks.Where(task => task.DueDate >= dueFrom);
        }
        if (query.DueThrough is { } dueThrough)
        {
            tasks = tasks.Where(task => task.DueDate <= dueThrough);
        }
        if (query.ExcludeCompleted)
        {
            tasks = tasks.Where(task => task.Status != TaskState.Completed);
        }

        var today = DateOnly.FromDateTime(StudentTime.Local(DateTime.UtcNow, zone));
        if (!string.IsNullOrWhiteSpace(query.FilterView))
        {
            tasks = query.FilterView.ToLowerInvariant() switch
            {
                "today" => tasks.Where(t => t.DueDate == today || t.StartDate == today),
                "week" => tasks.Where(t => t.DueDate.HasValue && t.DueDate.Value >= today && t.DueDate.Value <= today.AddDays(7)),
                "overdue" => tasks.Where(t => t.Status != TaskState.Completed && t.DueDate.HasValue && t.DueDate.Value < today),
                "completed" => tasks.Where(t => t.Status == TaskState.Completed),
                "nodate" => tasks.Where(t => t.DueDate == null && t.StartDate == null),
                _ => tasks
            };
        }

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var search = query.Search.Trim().ToLowerInvariant();
            tasks = tasks.Where(task =>
                task.Title.ToLower().Contains(search) ||
                (task.Description != null && task.Description.ToLower().Contains(search)) ||
                (task.Course != null && task.Course.Name.ToLower().Contains(search)) ||
                (task.Course != null && task.Course.Code.ToLower().Contains(search)));
        }

        var isDesc = string.Equals(query.SortOrder, "desc", StringComparison.OrdinalIgnoreCase);

        IOrderedQueryable<TaskItem> ordered = query.SortBy?.ToLowerInvariant() switch
        {
            "createdat" => isDesc ? tasks.OrderByDescending(t => t.CreatedAtUtc) : tasks.OrderBy(t => t.CreatedAtUtc),
            "priority" => isDesc
                ? tasks.OrderByDescending(t => t.Priority == TaskPriority.High ? 3 : t.Priority == TaskPriority.Medium ? 2 : 1)
                : tasks.OrderBy(t => t.Priority == TaskPriority.High ? 3 : t.Priority == TaskPriority.Medium ? 2 : 1),
            "course" => isDesc
                ? tasks.OrderByDescending(t => t.Course != null ? t.Course.Name : "")
                : tasks.OrderBy(t => t.Course != null ? t.Course.Name : ""),
            "status" => isDesc ? tasks.OrderByDescending(t => t.Status) : tasks.OrderBy(t => t.Status),
            _ => isDesc
                ? tasks.OrderByDescending(t => t.DueDate.HasValue).ThenByDescending(t => t.DueDate).ThenByDescending(t => t.CreatedAtUtc)
                : tasks.OrderBy(t => t.DueDate == null).ThenBy(t => t.DueDate).ThenByDescending(t => t.Priority == TaskPriority.High ? 3 : t.Priority == TaskPriority.Medium ? 2 : 1)
        };

        var totalCount = await tasks.CountAsync(cancellationToken);
        var pageItems = await ordered.ThenBy(t => t.Id)
            .Skip((query.Page - 1) * query.PageSize)
            .Take(query.PageSize)
            .ToListAsync(cancellationToken);

        return (pageItems, totalCount);
    }

    public Task<TaskItem?> FindByIdAsync(Guid userId, Guid taskId, CancellationToken cancellationToken) =>
        dbContext.Tasks
            .Include(task => task.Course)
            .Include(task => task.Subtasks)
            .SingleOrDefaultAsync(task => task.Id == taskId && task.UserId == userId, cancellationToken);

    public async Task AddAsync(TaskItem task, CancellationToken cancellationToken)
    {
        dbContext.Tasks.Add(task);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public Task SaveChangesAsync(CancellationToken cancellationToken) => dbContext.SaveChangesAsync(cancellationToken);

    public async Task DeleteAsync(TaskItem task, CancellationToken cancellationToken)
    {
        dbContext.Tasks.Remove(task);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task<DashboardResponse> GetDashboardAsync(Guid userId, DateOnly today, CancellationToken cancellationToken)
    {
        var userTasks = await dbContext.Tasks
            .AsNoTracking()
            .Include(t => t.Course)
            .Where(t => t.UserId == userId)
            .ToListAsync(cancellationToken);

        var nowLocalTime = TimeOnly.FromDateTime(StudentTime.Local(DateTime.UtcNow, zone));
        var total = userTasks.Count;
        var completed = userTasks.Count(t => t.Status == TaskState.Completed);
        var upcoming = userTasks.Count(t => t.Status != TaskState.Completed && t.DueDate.HasValue && t.DueDate.Value >= today && t.DueDate.Value <= today.AddDays(7));
        var overdue = userTasks.Count(t => IsTaskOverdue(t, today, nowLocalTime));
        var todayTasks = userTasks.Count(t => t.DueDate == today || t.StartDate == today);
        var thisWeekTasks = userTasks.Count(t => t.DueDate.HasValue && t.DueDate.Value >= today && t.DueDate.Value <= today.AddDays(7));
        var overallPercent = total == 0 ? 0 : Math.Round((double)completed / total * 100, 1);

        // Course Stats
        var courses = await dbContext.Courses
            .AsNoTracking()
            .Where(c => c.UserId == userId)
            .OrderBy(c => c.Name)
            .ToListAsync(cancellationToken);

        var coursesStats = courses.Select(c =>
        {
            var cTasks = userTasks.Where(t => t.CourseId == c.Id).ToList();
            var cTotal = cTasks.Count;
            var cCompleted = cTasks.Count(t => t.Status == TaskState.Completed);
            var cPercent = cTotal == 0 ? 0 : Math.Round((double)cCompleted / cTotal * 100, 1);
            var graded = cTasks.Where(t => t.ActualGrade.HasValue).Select(t => t.ActualGrade!.Value).ToList();
            decimal? avg = graded.Count != 0 ? Math.Round(graded.Average(), 2) : null;
            return new CourseStatsResponse(c.Id, c.Name, c.Code, c.Color, cTotal, cCompleted, cPercent, avg);
        }).ToList();

        // Weekly completions (last 7 days including today)
        var weeklyCompletions = new List<DailyCompletionStat>();
        for (var i = 6; i >= 0; i--)
        {
            var d = today.AddDays(-i);
            var count = userTasks.Count(t =>
                t.Status == TaskState.Completed &&
                t.CompletedAtUtc is DateTime finished && DateOnly.FromDateTime(StudentTime.Local(finished, zone)) == d);
            weeklyCompletions.Add(new DailyCompletionStat(d, d.DayOfWeek.ToString()[..3], count));
        }

        // Priority stats
        var priorityStats = new List<PriorityStat>
        {
            new(TaskPriority.High, userTasks.Count(t => t.Priority == TaskPriority.High && t.Status != TaskState.Completed), userTasks.Count(t => t.Priority == TaskPriority.High)),
            new(TaskPriority.Medium, userTasks.Count(t => t.Priority == TaskPriority.Medium && t.Status != TaskState.Completed), userTasks.Count(t => t.Priority == TaskPriority.Medium)),
            new(TaskPriority.Low, userTasks.Count(t => t.Priority == TaskPriority.Low && t.Status != TaskState.Completed), userTasks.Count(t => t.Priority == TaskPriority.Low))
        };

        // Grades summary
        var allGraded = userTasks.Where(t => t.ActualGrade.HasValue).Select(t => t.ActualGrade!.Value).ToList();
        decimal? overallAvgGrade = allGraded.Count != 0 ? Math.Round(allGraded.Average(), 2) : null;
        var courseGrades = coursesStats
            .Where(cs => cs.AverageGrade.HasValue)
            .Select(cs => new CourseGradeSummary(
                cs.Id,
                cs.Name,
                cs.Code,
                cs.Color,
                cs.AverageGrade!.Value,
                userTasks.Count(t => t.CourseId == cs.Id && t.ActualGrade.HasValue)))
            .ToList();

        var gradesSummary = new GradesSummaryResponse(overallAvgGrade, allGraded.Count, courseGrades);

        // Weekly Goal
        // Calculate start of current week (e.g. Sunday or Monday; let's use current week start based on DayOfWeek)
        var diff = (7 + (int)today.DayOfWeek - (int)DayOfWeek.Sunday) % 7;
        var weekStart = today.AddDays(-diff);
        var currentGoal = await weeklyGoalRepository.GetCurrentGoalAsync(userId, weekStart, cancellationToken);

        return new DashboardResponse(
            today,
            total,
            completed,
            upcoming,
            overdue,
            todayTasks,
            thisWeekTasks,
            overallPercent,
            coursesStats,
            weeklyCompletions,
            priorityStats,
            gradesSummary,
            currentGoal);
    }

    public async Task<IReadOnlyList<ReminderResponse>> GetRemindersAsync(Guid userId, DateTime nowUtc, CancellationToken cancellationToken)
    {
        var tasks = await dbContext.Tasks
            .AsNoTracking()
            .Include(t => t.Course)
            .Where(t => t.UserId == userId && t.Status != TaskState.Completed)
            .Where(t => t.ReminderDateTime != null || t.ReminderMinutesBefore != null)
            .ToListAsync(cancellationToken);

        var list = new List<ReminderResponse>();
        foreach (var t in tasks)
        {
            var due = StudentTime.DueUtc(t, zone);
            if (StudentTime.ReminderUtc(t, due) is not DateTime target) continue;
            list.Add(new ReminderResponse(t.Id, t.Title, t.CourseId, t.Course?.Name, t.Course?.Color,
                t.DueDate, t.DueTime, target, target <= nowUtc, due < nowUtc));
        }

        return list
            .OrderByDescending(r => r.IsOverdue)
            .ThenByDescending(r => r.IsDue)
            .ThenBy(r => r.ReminderDateTime)
            .ToList();
    }

    public Task<Subtask?> FindSubtaskByIdAsync(Guid userId, Guid taskId, Guid subtaskId, CancellationToken cancellationToken) =>
        dbContext.Subtasks
            .Include(s => s.Task)
            .SingleOrDefaultAsync(s => s.Id == subtaskId && s.TaskId == taskId && s.Task!.UserId == userId, cancellationToken);

    public async Task AddSubtaskAsync(Subtask subtask, CancellationToken cancellationToken)
    {
        dbContext.Subtasks.Add(subtask);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteSubtaskAsync(Subtask subtask, CancellationToken cancellationToken)
    {
        dbContext.Subtasks.Remove(subtask);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    private static bool IsTaskOverdue(TaskItem task, DateOnly today, TimeOnly nowLocalTime)
    {
        if (task.Status == TaskState.Completed || !task.DueDate.HasValue) return false;
        if (task.DueDate.Value < today) return true;
        return task.DueDate.Value == today && task.DueTime.HasValue && task.DueTime.Value < nowLocalTime;
    }
}

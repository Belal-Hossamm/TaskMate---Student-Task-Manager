using Microsoft.EntityFrameworkCore;
using TaskMate.Api.Contracts;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public sealed class WeeklyGoalRepository(TaskMateDbContext dbContext, TimeZoneInfo? zone = null) : IWeeklyGoalRepository
{
    public async Task<WeeklyGoalResponse?> GetCurrentGoalAsync(Guid userId, DateOnly weekStartDate, CancellationToken cancellationToken)
    {
        var goal = await dbContext.WeeklyGoals
            .AsNoTracking()
            .SingleOrDefaultAsync(g => g.UserId == userId && g.WeekStartDate == weekStartDate, cancellationToken);

        if (goal is null) return null;

        var completedCount = await CountCompletedThisWeekAsync(userId, weekStartDate, cancellationToken);
        var percent = goal.TargetTasksCount == 0 ? 0 : Math.Min(100, Math.Round((double)completedCount / goal.TargetTasksCount * 100, 1));
        return new WeeklyGoalResponse(goal.Id, goal.WeekStartDate, goal.TargetTasksCount, completedCount, percent);
    }

    public async Task<WeeklyGoalResponse> SetGoalAsync(Guid userId, DateOnly weekStartDate, int targetTasksCount, CancellationToken cancellationToken)
    {
        var goal = await dbContext.WeeklyGoals
            .SingleOrDefaultAsync(g => g.UserId == userId && g.WeekStartDate == weekStartDate, cancellationToken);

        if (goal is null)
        {
            goal = new WeeklyGoal
            {
                UserId = userId,
                WeekStartDate = weekStartDate,
                TargetTasksCount = targetTasksCount,
                CreatedAtUtc = DateTime.UtcNow
            };
            dbContext.WeeklyGoals.Add(goal);
        }
        else
        {
            goal.TargetTasksCount = targetTasksCount;
        }

        await dbContext.SaveChangesAsync(cancellationToken);

        var completedCount = await CountCompletedThisWeekAsync(userId, weekStartDate, cancellationToken);
        var percent = goal.TargetTasksCount == 0 ? 0 : Math.Min(100, Math.Round((double)completedCount / goal.TargetTasksCount * 100, 1));
        return new WeeklyGoalResponse(goal.Id, goal.WeekStartDate, goal.TargetTasksCount, completedCount, percent);
    }

    private Task<int> CountCompletedThisWeekAsync(Guid userId, DateOnly weekStartDate, CancellationToken cancellationToken)
    {
        var weekStartUtc = StudentTime.Utc(weekStartDate, TimeOnly.MinValue, zone);
        var weekEndUtc = StudentTime.Utc(weekStartDate.AddDays(7), TimeOnly.MinValue, zone);

        return dbContext.Tasks
            .AsNoTracking()
            .CountAsync(t => t.UserId == userId &&
                             t.Status == TaskState.Completed &&
                             t.CompletedAtUtc >= weekStartUtc &&
                             t.CompletedAtUtc < weekEndUtc,
                        cancellationToken);
    }
}

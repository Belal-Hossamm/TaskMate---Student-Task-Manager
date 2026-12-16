using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public interface IWeeklyGoalRepository
{
    Task<WeeklyGoalResponse?> GetCurrentGoalAsync(Guid userId, DateOnly weekStartDate, CancellationToken cancellationToken);
    Task<WeeklyGoalResponse> SetGoalAsync(Guid userId, DateOnly weekStartDate, int targetTasksCount, CancellationToken cancellationToken);
}

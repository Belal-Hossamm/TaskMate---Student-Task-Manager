using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public interface IWeeklyScheduleRepository
{
    Task<IReadOnlyList<WeeklyScheduleResponse>> GetAllAsync(Guid userId, CancellationToken cancellationToken);
    Task<WeeklyScheduleItem?> FindByIdAsync(Guid userId, Guid itemId, CancellationToken cancellationToken);
    Task AddAsync(WeeklyScheduleItem item, CancellationToken cancellationToken);
    Task SaveChangesAsync(CancellationToken cancellationToken);
    Task DeleteAsync(WeeklyScheduleItem item, CancellationToken cancellationToken);
}

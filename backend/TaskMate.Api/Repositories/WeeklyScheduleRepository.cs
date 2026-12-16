using Microsoft.EntityFrameworkCore;
using TaskMate.Api.Contracts;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public sealed class WeeklyScheduleRepository(TaskMateDbContext dbContext) : IWeeklyScheduleRepository
{
    public async Task<IReadOnlyList<WeeklyScheduleResponse>> GetAllAsync(Guid userId, CancellationToken cancellationToken)
    {
        return await dbContext.WeeklySchedules
            .AsNoTracking()
            .Where(s => s.UserId == userId)
            .OrderBy(s => s.DayOfWeek)
            .ThenBy(s => s.StartTime)
            .Select(s => new WeeklyScheduleResponse(
                s.Id,
                s.Title,
                s.DayOfWeek,
                s.StartTime,
                s.EndTime,
                s.CourseId,
                s.Course != null ? s.Course.Name : null,
                s.Course != null ? s.Course.Color : null,
                s.LocationOrLink))
            .ToListAsync(cancellationToken);
    }

    public Task<WeeklyScheduleItem?> FindByIdAsync(Guid userId, Guid itemId, CancellationToken cancellationToken) =>
        dbContext.WeeklySchedules
            .Include(s => s.Course)
            .SingleOrDefaultAsync(s => s.Id == itemId && s.UserId == userId, cancellationToken);

    public async Task AddAsync(WeeklyScheduleItem item, CancellationToken cancellationToken)
    {
        dbContext.WeeklySchedules.Add(item);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public Task SaveChangesAsync(CancellationToken cancellationToken) => dbContext.SaveChangesAsync(cancellationToken);

    public async Task DeleteAsync(WeeklyScheduleItem item, CancellationToken cancellationToken)
    {
        dbContext.WeeklySchedules.Remove(item);
        await dbContext.SaveChangesAsync(cancellationToken);
    }
}

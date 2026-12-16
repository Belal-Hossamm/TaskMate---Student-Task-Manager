using Microsoft.EntityFrameworkCore;
using TaskMate.Api.Contracts;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public sealed class CourseRepository(TaskMateDbContext dbContext) : ICourseRepository
{
    public async Task<IReadOnlyList<CourseResponse>> GetAllAsync(Guid userId, CancellationToken cancellationToken)
    {
        var courses = await dbContext.Courses
            .AsNoTracking()
            .Where(c => c.UserId == userId)
            .OrderBy(c => c.Name)
            .Select(c => new
            {
                Course = c,
                TotalTasks = c.Tasks.Count,
                CompletedTasks = c.Tasks.Count(t => t.Status == TaskState.Completed),
                GradedTasks = c.Tasks.Where(t => t.ActualGrade.HasValue).Select(t => t.ActualGrade!.Value).ToList()
            })
            .ToListAsync(cancellationToken);

        return courses.Select(item =>
        {
            var percent = item.TotalTasks == 0 ? 0 : Math.Round((double)item.CompletedTasks / item.TotalTasks * 100, 1);
            decimal? avgGrade = item.GradedTasks.Count != 0 ? Math.Round(item.GradedTasks.Average(), 2) : null;
            return new CourseResponse(
                item.Course.Id,
                item.Course.Name,
                item.Course.Code,
                item.Course.Color,
                item.Course.InstructorName,
                item.TotalTasks,
                item.CompletedTasks,
                percent,
                avgGrade,
                item.Course.CreatedAtUtc);
        }).ToList();
    }

    public Task<Course?> FindByIdAsync(Guid userId, Guid courseId, CancellationToken cancellationToken) =>
        dbContext.Courses.SingleOrDefaultAsync(c => c.Id == courseId && c.UserId == userId, cancellationToken);

    public async Task<CourseResponse?> GetCourseResponseAsync(Guid userId, Guid courseId, CancellationToken cancellationToken)
    {
        var item = await dbContext.Courses
            .AsNoTracking()
            .Where(c => c.Id == courseId && c.UserId == userId)
            .Select(c => new
            {
                Course = c,
                TotalTasks = c.Tasks.Count,
                CompletedTasks = c.Tasks.Count(t => t.Status == TaskState.Completed),
                GradedTasks = c.Tasks.Where(t => t.ActualGrade.HasValue).Select(t => t.ActualGrade!.Value).ToList()
            })
            .SingleOrDefaultAsync(cancellationToken);

        if (item is null) return null;

        var percent = item.TotalTasks == 0 ? 0 : Math.Round((double)item.CompletedTasks / item.TotalTasks * 100, 1);
        decimal? avgGrade = item.GradedTasks.Count != 0 ? Math.Round(item.GradedTasks.Average(), 2) : null;

        return new CourseResponse(
            item.Course.Id,
            item.Course.Name,
            item.Course.Code,
            item.Course.Color,
            item.Course.InstructorName,
            item.TotalTasks,
            item.CompletedTasks,
            percent,
            avgGrade,
            item.Course.CreatedAtUtc);
    }

    public async Task AddAsync(Course course, CancellationToken cancellationToken)
    {
        dbContext.Courses.Add(course);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public Task SaveChangesAsync(CancellationToken cancellationToken) => dbContext.SaveChangesAsync(cancellationToken);

    public async Task DeleteAsync(Course course, CancellationToken cancellationToken)
    {
        // The SQL Server provider can retry the whole transaction as one operation.
        await dbContext.Database.CreateExecutionStrategy().ExecuteAsync(async () =>
        {
            await using var transaction = await dbContext.Database.BeginTransactionAsync(cancellationToken);
            await dbContext.Tasks
                .Where(task => task.CourseId == course.Id)
                .ExecuteUpdateAsync(setters => setters
                    .SetProperty(task => task.CourseId, (Guid?)null), cancellationToken);
            await dbContext.WeeklySchedules
                .Where(item => item.CourseId == course.Id)
                .ExecuteUpdateAsync(setters => setters
                    .SetProperty(item => item.CourseId, (Guid?)null), cancellationToken);
            dbContext.Courses.Remove(course);
            await dbContext.SaveChangesAsync(cancellationToken);
            await transaction.CommitAsync(cancellationToken);
        });
    }
}

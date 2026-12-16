using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public interface ICourseRepository
{
    Task<IReadOnlyList<CourseResponse>> GetAllAsync(Guid userId, CancellationToken cancellationToken);
    Task<Course?> FindByIdAsync(Guid userId, Guid courseId, CancellationToken cancellationToken);
    Task<CourseResponse?> GetCourseResponseAsync(Guid userId, Guid courseId, CancellationToken cancellationToken);
    Task AddAsync(Course course, CancellationToken cancellationToken);
    Task SaveChangesAsync(CancellationToken cancellationToken);
    Task DeleteAsync(Course course, CancellationToken cancellationToken);
}

using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public interface IPendingRegistrationRepository
{
    Task<PendingRegistration?> FindByNormalizedEmailAsync(string normalizedEmail, CancellationToken cancellationToken);
    Task SaveChangesAsync(CancellationToken cancellationToken);
    void Add(PendingRegistration registration);
    void Remove(PendingRegistration registration);
}

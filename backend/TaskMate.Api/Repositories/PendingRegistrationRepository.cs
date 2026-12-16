using Microsoft.EntityFrameworkCore;
using TaskMate.Api.Data;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Repositories;

public sealed class PendingRegistrationRepository(TaskMateDbContext dbContext) : IPendingRegistrationRepository
{
    public Task<PendingRegistration?> FindByNormalizedEmailAsync(string normalizedEmail, CancellationToken cancellationToken) =>
        dbContext.PendingRegistrations.SingleOrDefaultAsync(x => x.NormalizedEmail == normalizedEmail, cancellationToken);

    public void Add(PendingRegistration registration) => dbContext.PendingRegistrations.Add(registration);
    public void Remove(PendingRegistration registration) => dbContext.PendingRegistrations.Remove(registration);
    public Task SaveChangesAsync(CancellationToken cancellationToken) => dbContext.SaveChangesAsync(cancellationToken);
}

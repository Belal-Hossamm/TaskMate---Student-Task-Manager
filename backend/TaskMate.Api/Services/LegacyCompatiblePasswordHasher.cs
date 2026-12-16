using Microsoft.AspNetCore.Identity;
using TaskMate.Api.Domain;

namespace TaskMate.Api.Services;

/// <summary>
/// Wraps ASP.NET Core Identity's password hasher while preserving verification
/// for existing users migrated with the legacy v1 PBKDF2 format.
/// </summary>
public sealed class LegacyCompatiblePasswordHasher : IPasswordHasher<User>
{
    private readonly PasswordHasher<User> _identityHasher = new();
    private readonly PasswordHasher _legacyHasher = new();

    public string HashPassword(User user, string password)
        => _identityHasher.HashPassword(user, password);

    public PasswordVerificationResult VerifyHashedPassword(User user, string hashedPassword, string providedPassword)
    {
        if (string.IsNullOrEmpty(hashedPassword))
        {
            return PasswordVerificationResult.Failed;
        }

        if (hashedPassword.StartsWith("v1.", StringComparison.Ordinal))
        {
            return _legacyHasher.Verify(providedPassword, hashedPassword)
                ? PasswordVerificationResult.SuccessRehashNeeded
                : PasswordVerificationResult.Failed;
        }

        return _identityHasher.VerifyHashedPassword(user, hashedPassword, providedPassword);
    }
}

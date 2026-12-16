using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Identity;
using TaskMate.Api.Contracts;
using TaskMate.Api.Domain;
using TaskMate.Api.Repositories;

namespace TaskMate.Api.Services;

public sealed class AuthService(
    UserManager<User> userManager,
    IPendingRegistrationRepository pendingRegistrations,
    IPasswordHasher<User> passwordHasher,
    IEmailSender emailSender,
    ITokenService tokenService,
    TimeProvider timeProvider,
    IConfiguration? configuration = null,
    IHostEnvironment? environment = null,
    ILogger<AuthService>? logger = null) : IAuthService
{
    private const string DummyHash = "v1.600000.AAAAAAAAAAAAAAAAAAAAAA==.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";

    public async Task<RegistrationResult> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim();
        var normalizedEmail = NormalizeEmail(email);
        var existingUser = await userManager.FindByEmailAsync(email);
        if (existingUser is not null)
        {
            var message = string.IsNullOrEmpty(existingUser.PasswordHash)
                ? "An account already exists for this email via Google Sign-In. Sign in with Google and set a password in Settings."
                : null;
            return new RegistrationResult(RegistrationFailureReason.EmailTaken, message);
        }

        var now = timeProvider.GetUtcNow().UtcDateTime;
        var code = CreateVerificationCode();
        var registration = await pendingRegistrations.FindByNormalizedEmailAsync(normalizedEmail, cancellationToken);
        if (registration is null)
        {
            registration = new PendingRegistration { CreatedAtUtc = now };
            pendingRegistrations.Add(registration);
        }

        var tempUser = new User { Email = email, UserName = email, Name = request.Name.Trim() };
        registration.Name = tempUser.Name;
        registration.Email = email;
        registration.NormalizedEmail = normalizedEmail;
        registration.PasswordHash = passwordHasher.HashPassword(tempUser, request.Password);
        registration.VerificationTokenHash = HashCode(normalizedEmail, code);
        registration.ExpiresAtUtc = now.AddMinutes(30);
        await pendingRegistrations.SaveChangesAsync(cancellationToken);

        try
        {
            await emailSender.SendVerificationEmailAsync(registration.Email, registration.Name, code, cancellationToken);
        }
        catch (EmailDeliveryException)
        {
            return new RegistrationResult(RegistrationFailureReason.EmailDeliveryFailed);
        }

        return new RegistrationResult(null);
    }

    public async Task<AuthResponse?> VerifyEmailAsync(VerifyEmailRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim();
        var normalizedEmail = NormalizeEmail(email);
        var registration = await pendingRegistrations.FindByNormalizedEmailAsync(normalizedEmail, cancellationToken);
        var now = timeProvider.GetUtcNow().UtcDateTime;
        if (registration is null)
        {
            return null;
        }
        if (registration.ExpiresAtUtc < now)
        {
            pendingRegistrations.Remove(registration);
            await pendingRegistrations.SaveChangesAsync(cancellationToken);
            return null;
        }
        if (registration.VerificationTokenHash != HashCode(normalizedEmail, request.Code.Trim()))
        {
            return null;
        }

        if (await userManager.FindByEmailAsync(registration.Email) is not null)
        {
            pendingRegistrations.Remove(registration);
            await pendingRegistrations.SaveChangesAsync(cancellationToken);
            return null;
        }

        var user = new User
        {
            Name = registration.Name,
            Email = registration.Email,
            UserName = registration.Email,
            EmailConfirmed = true,
            PasswordHash = registration.PasswordHash,
            CreatedAtUtc = now
        };

        var createResult = await userManager.CreateAsync(user);
        if (!createResult.Succeeded)
        {
            return null;
        }

        pendingRegistrations.Remove(registration);
        await pendingRegistrations.SaveChangesAsync(cancellationToken);
        return CreateResponse(user);
    }

    public async Task<bool> ResendVerificationCodeAsync(ResendVerificationRequest request, CancellationToken cancellationToken)
    {
        var normalizedEmail = NormalizeEmail(request.Email);
        var registration = await pendingRegistrations.FindByNormalizedEmailAsync(normalizedEmail, cancellationToken);
        var now = timeProvider.GetUtcNow().UtcDateTime;
        if (registration is null || registration.ExpiresAtUtc < now)
        {
            if (registration is not null)
            {
                pendingRegistrations.Remove(registration);
                await pendingRegistrations.SaveChangesAsync(cancellationToken);
            }
            return false;
        }

        var code = CreateVerificationCode();
        registration.VerificationTokenHash = HashCode(normalizedEmail, code);
        registration.ExpiresAtUtc = now.AddMinutes(30);
        await pendingRegistrations.SaveChangesAsync(cancellationToken);

        try
        {
            await emailSender.SendVerificationEmailAsync(registration.Email, registration.Name, code, cancellationToken);
            return true;
        }
        catch (EmailDeliveryException)
        {
            return false;
        }
    }

    public async Task RequestResetAsync(ForgotPasswordRequest request, CancellationToken cancellationToken)
    {
        var development = environment?.IsDevelopment() == true;
        var address = configuration?["PasswordReset:ClientUrl"];
        if (development && string.IsNullOrWhiteSpace(address)) address = "http://localhost:5173/";
        // Never use the supplied Host header to create an emailed link.
        if (!Uri.TryCreate(address, UriKind.Absolute, out var client) ||
            !(client.Scheme == Uri.UriSchemeHttps || (development && client.IsLoopback && client.Scheme == Uri.UriSchemeHttp)) ||
            client.UserInfo.Length > 0 || client.Query.Length > 0 || client.Fragment.Length > 0 ||
            (!development && emailSender is DevelopmentEmailSender))
        {
            logger?.LogWarning("Password recovery requires a trusted client URL and configured email delivery.");
            return;
        }
        var user = await userManager.FindByEmailAsync(request.Email.Trim());
        if (user is null || !user.EmailConfirmed || !await userManager.HasPasswordAsync(user)) return;

        var code = await userManager.GeneratePasswordResetTokenAsync(user);
        var link = $"{client.AbsoluteUri}#reset={user.Id}&code={Uri.EscapeDataString(code)}";
        try
        {
            await emailSender.SendPasswordResetAsync(user.Email!, link, cancellationToken);
        }
        catch (EmailDeliveryException)
        {
            logger?.LogWarning("Password recovery message could not be delivered.");
        }
    }

    public async Task<bool> ResetPasswordAsync(ResetPasswordRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(request.UserId.ToString());
        if (user is null || !user.EmailConfirmed || !await userManager.HasPasswordAsync(user)) return false;

        // Identity validates the token and updates the password and stamp in the same save.
        user.PasswordResetAtUtc = timeProvider.GetUtcNow().UtcDateTime;
        var result = await userManager.ResetPasswordAsync(user, request.Code, request.NewPassword);
        return result.Succeeded;
    }

    public async Task<LoginResult> LoginAsync(LoginRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByEmailAsync(request.Email.Trim());
        if (user is null)
        {
            _ = passwordHasher.VerifyHashedPassword(new User(), DummyHash, request.Password);
            return new LoginResult(null, LoginFailureReason.AccountNotFound);
        }

        if (string.IsNullOrEmpty(user.PasswordHash))
        {
            return new LoginResult(null, LoginFailureReason.ExternalLoginOnly);
        }

        var verification = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (verification == PasswordVerificationResult.Failed)
        {
            return new LoginResult(null, LoginFailureReason.IncorrectPassword);
        }

        if (verification == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
            await userManager.UpdateAsync(user);
        }

        return new LoginResult(CreateResponse(user), null);
    }

    public async Task<ExternalLoginResult> SignInWithExternalAsync(ExternalLoginRequest request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Provider) || string.IsNullOrWhiteSpace(request.ProviderKey))
        {
            return new ExternalLoginResult(null, "google_auth_failed", "External login identifier is missing.");
        }

        var email = request.Email?.Trim();
        if (string.IsNullOrWhiteSpace(email) || !request.EmailVerified)
        {
            return new ExternalLoginResult(null, "google_email_unverified", "Your Google account must have a verified email address.");
        }

        var user = await userManager.FindByLoginAsync(request.Provider, request.ProviderKey);
        if (user is not null)
        {
            return new ExternalLoginResult(CreateResponse(user));
        }

        user = await userManager.FindByEmailAsync(email);
        if (user is null)
        {
            var rawName = string.IsNullOrWhiteSpace(request.Name) ? email.Split('@')[0] : request.Name.Trim();
            if (rawName.Length < 2) rawName = "TaskMate User";
            if (rawName.Length > 80) rawName = rawName[..80];

            user = new User
            {
                Name = rawName,
                Email = email,
                UserName = email,
                EmailConfirmed = true,
                CreatedAtUtc = timeProvider.GetUtcNow().UtcDateTime
            };

            var createResult = await userManager.CreateAsync(user);
            if (!createResult.Succeeded)
            {
                user = await userManager.FindByEmailAsync(email);
                if (user is null)
                {
                    return new ExternalLoginResult(null, "google_account_error", "Could not create your TaskMate account.");
                }
            }
        }
        else if (!user.EmailConfirmed)
        {
            user.EmailConfirmed = true;
            await userManager.UpdateAsync(user);
        }

        var existingLogins = await userManager.GetLoginsAsync(user);
        if (!existingLogins.Any(l => l.LoginProvider == request.Provider && l.ProviderKey == request.ProviderKey))
        {
            var addLoginResult = await userManager.AddLoginAsync(user, new UserLoginInfo(request.Provider, request.ProviderKey, request.Provider));
            if (!addLoginResult.Succeeded)
            {
                return new ExternalLoginResult(null, "google_link_failed", "Could not link your Google account.");
            }
        }

        return new ExternalLoginResult(CreateResponse(user));
    }

    public async Task<UserSummary?> GetCurrentUserAsync(Guid userId, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        return user is null ? null : CreateUserSummary(user);
    }

    public async Task<UserSummary?> UpdateProfileAsync(Guid userId, UpdateProfileRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        if (user is null) return null;

        var email = request.Email.Trim();
        var existing = await userManager.FindByEmailAsync(email);
        if (existing is not null && existing.Id != user.Id) return null;

        user.Name = request.Name.Trim();
        if (!string.Equals(user.Email, email, StringComparison.OrdinalIgnoreCase))
        {
            var emailResult = await userManager.SetEmailAsync(user, email);
            if (!emailResult.Succeeded) return null;
            var userNameResult = await userManager.SetUserNameAsync(user, email);
            if (!userNameResult.Succeeded) return null;
        }

        var updateResult = await userManager.UpdateAsync(user);
        return updateResult.Succeeded ? CreateUserSummary(user) : null;
    }

    public async Task<bool> ChangePasswordAsync(Guid userId, ChangePasswordRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        if (user is null) return false;

        var result = await userManager.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);
        return result.Succeeded;
    }

    public async Task<bool> SetPasswordAsync(Guid userId, SetPasswordRequest request, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByIdAsync(userId.ToString());
        if (user is null || await userManager.HasPasswordAsync(user)) return false;

        var result = await userManager.AddPasswordAsync(user, request.NewPassword);
        return result.Succeeded;
    }

    private AuthResponse CreateResponse(User user)
    {
        var (token, expiresAtUtc) = tokenService.CreateAccessToken(user);
        return new AuthResponse(token, "Bearer", expiresAtUtc, CreateUserSummary(user));
    }

    private static UserSummary CreateUserSummary(User user)
        => new(user.Id, user.Name, user.Email ?? string.Empty, !string.IsNullOrEmpty(user.PasswordHash));

    private static string NormalizeEmail(string email) => email.Trim().ToUpperInvariant();

    private static string CreateVerificationCode() => RandomNumberGenerator.GetInt32(100_000, 1_000_000).ToString();

    private static string HashCode(string normalizedEmail, string code)
        => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes($"{normalizedEmail}:{code}")));
}

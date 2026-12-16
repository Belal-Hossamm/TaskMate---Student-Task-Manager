using TaskMate.Api.Contracts;

namespace TaskMate.Api.Services;

public enum LoginFailureReason
{
    AccountNotFound,
    IncorrectPassword,
    ExternalLoginOnly
}

public sealed record LoginResult(AuthResponse? Response, LoginFailureReason? FailureReason);

public enum RegistrationFailureReason
{
    EmailTaken,
    EmailDeliveryFailed,
    InvalidInput
}

public sealed record RegistrationResult(
    RegistrationFailureReason? FailureReason,
    string? ErrorMessage = null);

public sealed record ExternalLoginRequest(
    string Provider,
    string ProviderKey,
    string? Email,
    bool EmailVerified,
    string? Name);

public sealed record ExternalLoginResult(
    AuthResponse? Response,
    string? ErrorCode = null,
    string? ErrorMessage = null);

public interface IAuthService
{
    Task<RegistrationResult> RegisterAsync(RegisterRequest request, CancellationToken cancellationToken);
    Task<AuthResponse?> VerifyEmailAsync(VerifyEmailRequest request, CancellationToken cancellationToken);
    Task<bool> ResendVerificationCodeAsync(ResendVerificationRequest request, CancellationToken cancellationToken);
    Task RequestResetAsync(ForgotPasswordRequest request, CancellationToken cancellationToken);
    Task<bool> ResetPasswordAsync(ResetPasswordRequest request, CancellationToken cancellationToken);
    Task<LoginResult> LoginAsync(LoginRequest request, CancellationToken cancellationToken);
    Task<ExternalLoginResult> SignInWithExternalAsync(ExternalLoginRequest request, CancellationToken cancellationToken);
    Task<UserSummary?> GetCurrentUserAsync(Guid userId, CancellationToken cancellationToken);
    Task<UserSummary?> UpdateProfileAsync(Guid userId, UpdateProfileRequest request, CancellationToken cancellationToken);
    Task<bool> ChangePasswordAsync(Guid userId, ChangePasswordRequest request, CancellationToken cancellationToken);
    Task<bool> SetPasswordAsync(Guid userId, SetPasswordRequest request, CancellationToken cancellationToken);
}

using System.ComponentModel.DataAnnotations;

namespace TaskMate.Api.Contracts;

public sealed record RegisterRequest(
    [param: Required, StringLength(80, MinimumLength = 2)] string Name,
    [param: Required, EmailAddress, StringLength(254)] string Email,
    [param: Required, StringLength(128, MinimumLength = 6)] string Password);

public sealed record LoginRequest(
    [param: Required, EmailAddress, StringLength(254)] string Email,
    [param: Required, StringLength(128, MinimumLength = 1)] string Password);

public sealed record VerifyEmailRequest(
    [param: Required, EmailAddress, StringLength(254)] string Email,
    [param: Required, RegularExpression("^[0-9]{6}$")] string Code);

public sealed record RegistrationPendingResponse(string Message, string Email);

public sealed record ResendVerificationRequest(
    [param: Required, EmailAddress, StringLength(254)] string Email);

public sealed record UserSummary(Guid Id, string Name, string Email, bool HasPassword = true);

public sealed record UpdateProfileRequest(
    [param: Required, StringLength(80, MinimumLength = 2)] string Name,
    [param: Required, EmailAddress, StringLength(254)] string Email);

public sealed record ChangePasswordRequest(
    [param: Required, StringLength(128, MinimumLength = 1)] string CurrentPassword,
    [param: Required, StringLength(128, MinimumLength = 6)] string NewPassword);

public sealed record SetPasswordRequest(
    [param: Required, StringLength(128, MinimumLength = 6)] string NewPassword);

public sealed record GoogleExchangeRequest(
    [param: Required, StringLength(256, MinimumLength = 16)] string Code);

public sealed record AuthResponse(
    string AccessToken,
    string TokenType,
    DateTime ExpiresAtUtc,
    UserSummary User);

public sealed record ForgotPasswordRequest(
    [param: Required, EmailAddress, StringLength(254)] string Email);

public sealed record ResetPasswordRequest(
    Guid UserId,
    [param: Required, StringLength(4096)] string Code,
    [param: Required, StringLength(128, MinimumLength = 6)] string NewPassword);

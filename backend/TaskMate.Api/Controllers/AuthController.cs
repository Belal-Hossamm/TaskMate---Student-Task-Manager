using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.Extensions.Caching.Memory;
using TaskMate.Api.Contracts;
using TaskMate.Api.Services;

namespace TaskMate.Api.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController(
    IAuthService authService,
    IAuthenticationSchemeProvider schemeProvider,
    IMemoryCache cache) : ControllerBase
{
    private const string GoogleExchangeCachePrefix = "google-exchange:";
    [HttpPost("register")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    [ProducesResponseType<RegistrationPendingResponse>(StatusCodes.Status202Accepted)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<RegistrationPendingResponse>> Register(RegisterRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.RegisterAsync(request, cancellationToken);
        if (result.FailureReason == RegistrationFailureReason.EmailTaken)
        {
            return Conflict(new ProblemDetails
            {
                Title = result.ErrorMessage ?? "An account already exists for this email address.",
                Status = StatusCodes.Status409Conflict
            });
        }
        if (result.FailureReason == RegistrationFailureReason.EmailDeliveryFailed)
        {
            return Problem(title: "We could not send the verification email. Please try again later.", statusCode: StatusCodes.Status503ServiceUnavailable);
        }
        return Accepted(new RegistrationPendingResponse("We sent a 6-digit verification code to your email address.", request.Email.Trim()));
    }

    [HttpPost("verify-email")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    [ProducesResponseType<AuthResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<AuthResponse>> VerifyEmail(VerifyEmailRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.VerifyEmailAsync(request, cancellationToken);
        return result is null
            ? BadRequest(new ProblemDetails { Title = "This verification code is invalid or has expired.", Status = StatusCodes.Status400BadRequest })
            : Ok(result);
    }

    [HttpPost("resend-verification")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    [ProducesResponseType<RegistrationPendingResponse>(StatusCodes.Status202Accepted)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<RegistrationPendingResponse>> ResendVerification(ResendVerificationRequest request, CancellationToken cancellationToken)
    {
        var sent = await authService.ResendVerificationCodeAsync(request, cancellationToken);
        return sent
            ? Accepted(new RegistrationPendingResponse("We sent a new 6-digit verification code to your email address.", request.Email.Trim()))
            : BadRequest(new ProblemDetails { Title = "We could not send a new verification code. Please register again.", Status = StatusCodes.Status400BadRequest });
    }

    [HttpPost("forgot-password")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordRequest request, CancellationToken cancellationToken)
    {
        await authService.RequestResetAsync(request, cancellationToken);
        return Accepted(new { message = "If the account is eligible, a reset link will be sent." });
    }

    [HttpPost("reset-password")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ResetPassword(ResetPasswordRequest request, CancellationToken cancellationToken)
    {
        return await authService.ResetPasswordAsync(request, cancellationToken)
            ? NoContent()
            : BadRequest(new ProblemDetails { Title = "Invalid or expired password reset.", Status = 400 });
    }

    [HttpPost("login")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    [ProducesResponseType<AuthResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request, CancellationToken cancellationToken)
    {
        var result = await authService.LoginAsync(request, cancellationToken);
        if (result.Response is null)
        {
            return Unauthorized(new ProblemDetails
            {
                Title = result.FailureReason switch
                {
                    LoginFailureReason.AccountNotFound => "No account was found with this email. Please create an account first.",
                    LoginFailureReason.IncorrectPassword => "The password is incorrect. Please try again.",
                    LoginFailureReason.ExternalLoginOnly => "This account uses Google Sign-In. Please continue with Google.",
                    _ => "We couldn't sign you in. Please try again."
                },
                Status = StatusCodes.Status401Unauthorized
            });
        }
        return Ok(result.Response);
    }

    [HttpGet("providers")]
    [AllowAnonymous]
    public async Task<ActionResult<object>> GetProviders()
    {
        var googleEnabled = await schemeProvider.GetSchemeAsync(GoogleDefaults.AuthenticationScheme) is not null;
        return Ok(new { googleEnabled });
    }

    [HttpGet("google-login")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> GoogleLogin([FromQuery] string? returnUrl = null)
    {
        var safeReturnUrl = Url.IsLocalUrl(returnUrl) ? returnUrl! : "/";
        if (await schemeProvider.GetSchemeAsync(GoogleDefaults.AuthenticationScheme) is null)
        {
            return Redirect($"{safeReturnUrl}?authError=google_not_configured");
        }

        var callbackUrl = Url.Action(nameof(GoogleCallback), new { returnUrl = safeReturnUrl });
        var properties = new AuthenticationProperties { RedirectUri = callbackUrl };
        return Challenge(properties, GoogleDefaults.AuthenticationScheme);
    }

    [HttpGet("google-callback")]
    [AllowAnonymous]
    public async Task<IActionResult> GoogleCallback([FromQuery] string? returnUrl = null, CancellationToken cancellationToken = default)
    {
        var safeReturnUrl = Url.IsLocalUrl(returnUrl) ? returnUrl! : "/";
        var authResult = await HttpContext.AuthenticateAsync(IdentityConstants.ExternalScheme);
        try
        {
            if (!authResult.Succeeded || authResult.Principal is null)
            {
                return Redirect($"{safeReturnUrl}?authError=google_auth_failed");
            }

            var principal = authResult.Principal;
            var providerKey = principal.FindFirstValue(ClaimTypes.NameIdentifier);
            var email = principal.FindFirstValue(ClaimTypes.Email);
            var name = principal.FindFirstValue(ClaimTypes.Name);
            var emailVerifiedClaim = principal.FindFirstValue("email_verified")
                ?? principal.FindFirstValue("verified_email");
            var emailVerified = bool.TryParse(emailVerifiedClaim, out var parsedVerified) && parsedVerified;

            var result = await authService.SignInWithExternalAsync(
                new ExternalLoginRequest(
                    GoogleDefaults.AuthenticationScheme,
                    providerKey ?? string.Empty,
                    email,
                    emailVerified,
                    name),
                cancellationToken);

            if (result.Response is null)
            {
                var errorCode = Uri.EscapeDataString(result.ErrorCode ?? "google_auth_failed");
                return Redirect($"{safeReturnUrl}?authError={errorCode}");
            }

            var code = WebEncoders.Base64UrlEncode(RandomNumberGenerator.GetBytes(32));
            cache.Set($"{GoogleExchangeCachePrefix}{code}", result.Response, TimeSpan.FromMinutes(2));
            return Redirect($"{safeReturnUrl}?googleCode={Uri.EscapeDataString(code)}");
        }
        finally
        {
            await HttpContext.SignOutAsync(IdentityConstants.ExternalScheme);
        }
    }

    [HttpPost("google-exchange")]
    [AllowAnonymous]
    [EnableRateLimiting("auth")]
    [ProducesResponseType<AuthResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    public ActionResult<AuthResponse> GoogleExchange(GoogleExchangeRequest request)
    {
        var cacheKey = $"{GoogleExchangeCachePrefix}{request.Code.Trim()}";
        if (!cache.TryGetValue<AuthResponse>(cacheKey, out var authResponse) || authResponse is null)
        {
            return BadRequest(new ProblemDetails
            {
                Title = "Your Google sign-in session expired. Please try again.",
                Status = StatusCodes.Status400BadRequest
            });
        }

        cache.Remove(cacheKey);
        return Ok(authResponse);
    }

    [HttpGet("me")]
    [Authorize]
    [ProducesResponseType<UserSummary>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<UserSummary>> Me(CancellationToken cancellationToken)
    {
        var sub = User.FindFirstValue("sub") ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(sub, out var userId))
        {
            return Unauthorized();
        }

        var user = await authService.GetCurrentUserAsync(userId, cancellationToken);
        if (user is null)
        {
            return Unauthorized();
        }

        return Ok(user);
    }

    [HttpPut("me")]
    [Authorize]
    [ProducesResponseType<UserSummary>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<UserSummary>> UpdateMe(UpdateProfileRequest request, CancellationToken cancellationToken)
    {
        var sub = User.FindFirstValue("sub") ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(sub, out var userId)) return Unauthorized();
        var user = await authService.UpdateProfileAsync(userId, request, cancellationToken);
        return user is null
            ? Conflict(new ProblemDetails { Title = "This email address is already in use.", Status = StatusCodes.Status409Conflict })
            : Ok(user);
    }

    [HttpPost("change-password")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> ChangePassword(ChangePasswordRequest request, CancellationToken cancellationToken)
    {
        var sub = User.FindFirstValue("sub") ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(sub, out var userId)) return Unauthorized();
        return await authService.ChangePasswordAsync(userId, request, cancellationToken)
            ? NoContent()
            : BadRequest(new ProblemDetails { Title = "Your current password is incorrect.", Status = StatusCodes.Status400BadRequest });
    }

    [HttpPost("set-password")]
    [Authorize]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> SetPassword(SetPasswordRequest request, CancellationToken cancellationToken)
    {
        var sub = User.FindFirstValue("sub") ?? User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(sub, out var userId)) return Unauthorized();
        return await authService.SetPasswordAsync(userId, request, cancellationToken)
            ? NoContent()
            : BadRequest(new ProblemDetails { Title = "A password is already set for this account, or the new password is invalid.", Status = StatusCodes.Status400BadRequest });
    }
}

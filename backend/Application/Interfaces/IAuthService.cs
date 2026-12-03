using Application.DTOs.Auth;
using Application.DTOs.Users;
using Application.Services;

namespace Application.Interfaces;

public interface IAuthService
{
    Task<ServiceResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct);
    Task<ServiceResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct);
    Task<ServiceResult<UserResponse>> GetCurrentUserAsync(CancellationToken ct);
    Task<ServiceResult> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken ct);
    Task<ServiceResult> ChangePasswordAsync(ChangePasswordRequest request, CancellationToken ct);

    // Current role of the user, or null if it doesn't exist or was deactivated. It's compared with the token's
    // role on each request: a role change or a deactivation cuts access without waiting for the token to expire.
    Task<string?> GetActiveRoleAsync(Guid userId, CancellationToken ct);
}

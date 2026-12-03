using Application.DTOs.Auth;
using Application.DTOs.Users;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public sealed class AuthService(
    IUserRepository userRepository,
    IPasswordHasher passwordHasher,
    ITokenGenerator tokenGenerator,
    ICurrentUser currentUser,
    IUnitOfWork unitOfWork) : IAuthService
{
    private const string EntityName = "el usuario";

    public async Task<ServiceResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct)
    {
        var email = request.Email.Trim();
        if (await UserRules.CheckEmailIsFreeAsync(userRepository, email, excludeId: null, ct) is { IsSuccess: false } taken)
        {
            return taken;
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            Email = email,
            PasswordHash = passwordHasher.Hash(request.Password),
            Role = Roles.Client,
            IsActive = true,
        };
        userRepository.Add(user);
        var saved = await UserRules.SaveAsync(unitOfWork, ct);
        return saved.IsSuccess ? CreateResponse(user) : saved;
    }

    // Unknown user, deactivated user or wrong password: the same 401, without hints.
    public async Task<ServiceResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct)
    {
        var user = await userRepository.GetByEmailAsync(request.Email.Trim(), ct);
        if (user is null || !passwordHasher.Verify(user.PasswordHash, request.Password))
        {
            return ServiceResult.Unauthorized("Email o contraseña incorrectos.");
        }

        return CreateResponse(user);
    }

    public async Task<ServiceResult<UserResponse>> GetCurrentUserAsync(CancellationToken ct)
    {
        var user = await userRepository.GetByIdAsync(currentUser.Id, ct);
        return user is null ? ServiceResult.NotFound(EntityName, currentUser.Id) : user.ToResponse();
    }

    public async Task<ServiceResult> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken ct)
    {
        var user = await userRepository.GetByIdAsync(currentUser.Id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, currentUser.Id);
        }

        user.Name = request.Name.Trim();
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // 400 and not 401: the user is authenticated, only the current password is wrong (a 401 would make the
    // front end close the session).
    public async Task<ServiceResult> ChangePasswordAsync(ChangePasswordRequest request, CancellationToken ct)
    {
        var user = await userRepository.GetByIdAsync(currentUser.Id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, currentUser.Id);
        }

        if (!passwordHasher.Verify(user.PasswordHash, request.CurrentPassword))
        {
            return ServiceResult.BadRequest("La contraseña actual no es correcta.");
        }

        user.PasswordHash = passwordHasher.Hash(request.NewPassword);
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    public async Task<string?> GetActiveRoleAsync(Guid userId, CancellationToken ct) =>
        (await userRepository.GetByIdAsync(userId, ct))?.Role;

    private AuthResponse CreateResponse(User user)
    {
        var token = tokenGenerator.Create(user);
        return new AuthResponse(token.Token, token.ExpiresAt, user.ToResponse());
    }
}

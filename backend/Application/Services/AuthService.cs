using Application.DTOs.Auth;
using Application.DTOs.Users;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public sealed class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenGenerator _tokenGenerator;
    private readonly ICurrentUser _currentUser;
    private readonly IUnitOfWork _unitOfWork;

    private const string EntityName = "el usuario";

    public AuthService(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenGenerator tokenGenerator,
        ICurrentUser currentUser,
        IUnitOfWork unitOfWork)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenGenerator = tokenGenerator;
        _currentUser = currentUser;
        _unitOfWork = unitOfWork;
    }

    public async Task<ServiceResult<AuthResponse>> RegisterAsync(RegisterRequest request, CancellationToken ct)
    {
        var email = request.Email.Trim();
        if (await UserRules.CheckEmailIsFreeAsync(_userRepository, email, excludeId: null, ct) is { IsSuccess: false } taken)
        {
            return taken;
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            Email = email,
            PasswordHash = _passwordHasher.Hash(request.Password),
            Role = Roles.Client,
            IsActive = true,
        };
        _userRepository.Add(user);
        var saved = await UserRules.SaveAsync(_unitOfWork, ct);
        return saved.IsSuccess ? CreateResponse(user) : saved;
    }

    // Unknown user, deactivated user or wrong password: the same 401, without hints.
    public async Task<ServiceResult<AuthResponse>> LoginAsync(LoginRequest request, CancellationToken ct)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email.Trim(), ct);
        if (user is null || !_passwordHasher.Verify(user.PasswordHash, request.Password))
        {
            return ServiceResult.Unauthorized("Email o contraseña incorrectos.");
        }

        return CreateResponse(user);
    }

    public async Task<ServiceResult<UserResponse>> GetCurrentUserAsync(CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(_currentUser.Id, ct);
        return user is null ? ServiceResult.NotFound(EntityName, _currentUser.Id) : user.ToResponse();
    }

    public async Task<ServiceResult> UpdateProfileAsync(UpdateProfileRequest request, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(_currentUser.Id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, _currentUser.Id);
        }

        user.Name = request.Name.Trim();
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // 400 and not 401: the user is authenticated, only the current password is wrong (a 401 would make the
    // front end close the session).
    public async Task<ServiceResult> ChangePasswordAsync(ChangePasswordRequest request, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(_currentUser.Id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, _currentUser.Id);
        }

        if (!_passwordHasher.Verify(user.PasswordHash, request.CurrentPassword))
        {
            return ServiceResult.BadRequest("La contraseña actual no es correcta.");
        }

        user.PasswordHash = _passwordHasher.Hash(request.NewPassword);
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    public async Task<string?> GetActiveRoleAsync(Guid userId, CancellationToken ct) =>
        (await _userRepository.GetByIdAsync(userId, ct))?.Role;

    private AuthResponse CreateResponse(User user)
    {
        var token = _tokenGenerator.Create(user);
        return new AuthResponse(token.Token, token.ExpiresAt, user.ToResponse());
    }
}

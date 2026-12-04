using Application.DTOs.Users;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

// Staff CRUD of users. Admin sees and manages clients; SuperAdmin also manages Admins and sees the
// SuperAdmins. Anything else answers 403.
public sealed class UserService : IUserService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ICurrentUser _currentUser;
    private readonly IUnitOfWork _unitOfWork;

    private const string EntityName = "el usuario";

    public UserService(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ICurrentUser currentUser,
        IUnitOfWork unitOfWork)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _currentUser = currentUser;
        _unitOfWork = unitOfWork;
    }

    // Includes deactivated users (IsActive = false) so they can be reactivated.
    public async Task<ServiceResult<IReadOnlyList<UserResponse>>> GetAllAsync(string? role, string? search, CancellationToken ct)
    {
        var visible = UserRules.VisibleRoles(_currentUser.Role);
        if (role is not null)
        {
            if (CheckRoleExists(role) is { IsSuccess: false } unknown)
            {
                return unknown;
            }

            if (!visible.Contains(role))
            {
                return ServiceResult.Forbidden($"No tenés permiso para ver usuarios con el rol {role}.");
            }
        }

        var term = string.IsNullOrWhiteSpace(search) ? null : search.Trim();
        var users = await _userRepository.GetByRolesAsync(role is null ? visible : [role], term, ct);
        return users.Select(u => u.ToResponse()).ToList();
    }

    public async Task<ServiceResult<UserResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (!UserRules.VisibleRoles(_currentUser.Role).Contains(user.Role))
        {
            return ServiceResult.Forbidden("No tenés permiso para ver este usuario.");
        }

        return user.ToResponse();
    }

    public async Task<ServiceResult<UserResponse>> CreateAsync(CreateUserRequest request, CancellationToken ct)
    {
        var role = string.IsNullOrWhiteSpace(request.Role) ? Roles.Client : request.Role;
        if (CheckCanAssign(role) is { IsSuccess: false } denied)
        {
            return denied;
        }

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
            Role = role,
            IsActive = true,
        };
        _userRepository.Add(user);
        var saved = await UserRules.SaveAsync(_unitOfWork, ct);
        return saved.IsSuccess ? user.ToResponse() : saved;
    }

    // The password isn't changed here: UpdateUserRequest doesn't carry it (each user changes their own).
    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateUserRequest request, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (CheckCanManage(user) is { IsSuccess: false } denied)
        {
            return denied;
        }

        var role = string.IsNullOrWhiteSpace(request.Role) ? user.Role : request.Role;
        if (CheckCanAssign(role) is { IsSuccess: false } cannotAssign)
        {
            return cannotAssign;
        }

        var email = request.Email.Trim();
        if (await UserRules.CheckEmailIsFreeAsync(_userRepository, email, excludeId: id, ct) is { IsSuccess: false } taken)
        {
            return taken;
        }

        request.ApplyTo(user);
        user.Email = email;
        user.Role = role;
        return await UserRules.SaveAsync(_unitOfWork, ct);
    }

    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdAsync(id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (user.Id == _currentUser.Id)
        {
            return ServiceResult.Forbidden("No podés darte de baja a vos mismo.");
        }

        if (user.Role == Roles.SuperAdmin)
        {
            if (_currentUser.Role != Roles.SuperAdmin)
            {
                return ServiceResult.Forbidden("Solo un SuperAdmin puede dar de baja a otro SuperAdmin.");
            }

            if (await _userRepository.CountByRoleAsync(Roles.SuperAdmin, ct) <= 1)
            {
                return ServiceResult.Forbidden("No se puede dar de baja al último SuperAdmin activo.");
            }
        }
        else if (CheckCanManage(user) is { IsSuccess: false } denied)
        {
            return denied;
        }

        user.IsActive = false;
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // Same rules as the deactivation: Admin reactivates clients; SuperAdmin, anyone.
    public async Task<ServiceResult> ReactivateAsync(Guid id, CancellationToken ct)
    {
        var user = await _userRepository.GetByIdIncludingInactiveAsync(id, ct);
        if (user is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (user.Role == Roles.SuperAdmin)
        {
            if (_currentUser.Role != Roles.SuperAdmin)
            {
                return ServiceResult.Forbidden("Solo un SuperAdmin puede reactivar a otro SuperAdmin.");
            }
        }
        else if (CheckCanManage(user) is { IsSuccess: false } denied)
        {
            return denied;
        }

        if (user.IsActive)
        {
            return ServiceResult.Conflict("El usuario ya está activo.");
        }

        user.IsActive = true;
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    private ServiceResult CheckCanManage(User user) =>
        UserRules.ManageableRoles(_currentUser.Role).Contains(user.Role)
            ? ServiceResult.Ok()
            : ServiceResult.Forbidden($"No tenés permiso para modificar usuarios con el rol {user.Role}.");

    private ServiceResult CheckCanAssign(string role)
    {
        if (CheckRoleExists(role) is { IsSuccess: false } unknown)
        {
            return unknown;
        }

        if (UserRules.ManageableRoles(_currentUser.Role).Contains(role))
        {
            return ServiceResult.Ok();
        }

        return ServiceResult.Forbidden(role == Roles.SuperAdmin
            ? "No se pueden crear SuperAdmins desde la API."
            : $"No tenés permiso para asignar el rol {role}.");
    }

    private static ServiceResult CheckRoleExists(string role) =>
        role is Roles.SuperAdmin or Roles.Admin or Roles.Client
            ? ServiceResult.Ok()
            : ServiceResult.BadRequest($"El rol '{role}' no existe. Usá Client, Admin o SuperAdmin.");
}

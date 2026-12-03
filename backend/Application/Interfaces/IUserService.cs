using Application.DTOs.Users;
using Application.Services;

namespace Application.Interfaces;

public interface IUserService
{
    Task<ServiceResult<IReadOnlyList<UserResponse>>> GetAllAsync(string? role, string? search, CancellationToken ct);
    Task<ServiceResult<UserResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<UserResponse>> CreateAsync(CreateUserRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateUserRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
    Task<ServiceResult> ReactivateAsync(Guid id, CancellationToken ct);
}

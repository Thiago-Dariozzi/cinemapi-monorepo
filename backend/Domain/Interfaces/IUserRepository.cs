using Domain.Entities;

namespace Domain.Interfaces;

public interface IUserRepository : IBaseRepository<User>
{
    Task<User?> GetByEmailAsync(string email, CancellationToken ct);

    // Includes deactivated users: the unique index on Email counts them too.
    Task<bool> EmailExistsAsync(string email, Guid? excludeId, CancellationToken ct);

    // Includes deactivated users so they can be reactivated. search: part of the name or email (null = all).
    Task<IReadOnlyList<User>> GetByRolesAsync(IReadOnlyCollection<string> roles, string? search, CancellationToken ct);

    // Tracked and including deactivated users: used to reactivate one.
    Task<User?> GetByIdIncludingInactiveAsync(Guid id, CancellationToken ct);

    // Active users only (global filter).
    Task<int> CountByRoleAsync(string role, CancellationToken ct);
}

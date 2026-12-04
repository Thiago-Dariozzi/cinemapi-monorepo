using Domain.Entities;
using Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class UserRepository : BaseRepository<User>, IUserRepository
{
    public UserRepository(CinemAPIContext context)
        : base(context)
    {
    }

    // No ToLower(): the column uses the database's default collation (case-insensitive).
    public Task<User?> GetByEmailAsync(string email, CancellationToken ct) =>
        Context.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Email == email, ct);

    // IgnoreQueryFilters on purpose: the unique index on Email includes deactivated users.
    public Task<bool> EmailExistsAsync(string email, Guid? excludeId, CancellationToken ct) =>
        Context.Users.IgnoreQueryFilters().AnyAsync(u => u.Email == email && u.Id != excludeId, ct);

    // IgnoreQueryFilters on purpose: staff see deactivated users so they can reactivate them.
    // Contains becomes LIKE, which ignores case with the database collation.
    public async Task<IReadOnlyList<User>> GetByRolesAsync(IReadOnlyCollection<string> roles, string? search, CancellationToken ct) =>
        await Context.Users.IgnoreQueryFilters().AsNoTracking()
            .Where(u => roles.Contains(u.Role))
            .Where(u => search == null || u.Name.Contains(search) || u.Email.Contains(search))
            .OrderBy(u => u.Name)
            .ToListAsync(ct);

    // IgnoreQueryFilters on purpose: reactivating means finding a deactivated user.
    public Task<User?> GetByIdIncludingInactiveAsync(Guid id, CancellationToken ct) =>
        Context.Users.IgnoreQueryFilters().FirstOrDefaultAsync(u => u.Id == id, ct);

    public Task<int> CountByRoleAsync(string role, CancellationToken ct) =>
        Context.Users.CountAsync(u => u.Role == role, ct);
}

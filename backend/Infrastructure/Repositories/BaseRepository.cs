using Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

// The global filter (HasQueryFilter) of each configuration handles soft delete, so these queries already
// leave out inactive entities. Saving belongs to IUnitOfWork.
public abstract class BaseRepository<T> : IBaseRepository<T> where T : class, IEntity
{
    protected BaseRepository(CinemAPIContext context)
    {
        Context = context;
    }

    protected CinemAPIContext Context { get; }

    public virtual async Task<IReadOnlyList<T>> GetAllAsync(CancellationToken ct) =>
        await Context.Set<T>().AsNoTracking().ToListAsync(ct);

    // Not FindAsync: it skips the global filter when the entity is already tracked.
    public virtual Task<T?> GetByIdAsync(Guid id, CancellationToken ct) =>
        Context.Set<T>().FirstOrDefaultAsync(e => e.Id == id, ct);

    public Task<bool> ExistsAsync(Guid id, CancellationToken ct) =>
        Context.Set<T>().AnyAsync(e => e.Id == id, ct);

    public void Add(T entity) => Context.Set<T>().Add(entity);
}

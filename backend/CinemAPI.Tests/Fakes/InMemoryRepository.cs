using Domain.Interfaces;

namespace CinemAPI.Tests.Fakes;

// Mimics the real repositories: reads only see active entities (global filter) and GetByIdAsync returns the
// same stored instance, like an entity tracked by EF.
public abstract class InMemoryRepository<T> : IBaseRepository<T> where T : class, IEntity
{
    private readonly List<T> _items = [];

    // Includes inactive entities, to check the soft delete.
    public IReadOnlyList<T> Stored => _items;

    public void Seed(params T[] entities) => _items.AddRange(entities);

    public Task<IReadOnlyList<T>> GetAllAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<T>>(Active().ToList());

    public Task<T?> GetByIdAsync(Guid id, CancellationToken ct) =>
        Task.FromResult(Active().FirstOrDefault(e => e.Id == id));

    public Task<bool> ExistsAsync(Guid id, CancellationToken ct) => Task.FromResult(Active().Any(e => e.Id == id));

    public void Add(T entity) => _items.Add(entity);

    protected IEnumerable<T> Active() => _items.Where(e => e.IsActive);
}

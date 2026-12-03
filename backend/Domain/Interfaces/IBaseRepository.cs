namespace Domain.Interfaces;

// Reads only see active entities. GetByIdAsync returns the tracked entity: the service changes it and saves
// with IUnitOfWork, without Update or a second instance.
public interface IBaseRepository<T> where T : class, IEntity
{
    Task<IReadOnlyList<T>> GetAllAsync(CancellationToken ct);
    Task<T?> GetByIdAsync(Guid id, CancellationToken ct);
    Task<bool> ExistsAsync(Guid id, CancellationToken ct);
    void Add(T entity);
}

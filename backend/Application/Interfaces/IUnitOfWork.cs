namespace Application.Interfaces;

// One SaveChanges per use case: if it touches several entities, they are saved together.
public interface IUnitOfWork
{
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);

    // Returns false when a unique index rejects the save (two concurrent requests with the same data),
    // so the service can answer the same 409 as its own duplicate check.
    Task<bool> TrySaveChangesAsync(CancellationToken cancellationToken);

    // For the rare case that needs more than one SaveChanges: commits only when work returns true.
    Task<bool> ExecuteInTransactionAsync(Func<CancellationToken, Task<bool>> work, CancellationToken cancellationToken);
}

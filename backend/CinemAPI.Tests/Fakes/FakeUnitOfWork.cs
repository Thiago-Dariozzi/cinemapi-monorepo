using Application.Interfaces;

namespace CinemAPI.Tests.Fakes;

public sealed class FakeUnitOfWork : IUnitOfWork
{
    public int SaveCount { get; private set; }

    // Simulates what the database decides when saving (for example, another request that won the race).
    public bool RejectByUniqueIndex { get; set; }

    // Runs when the save is rejected, to leave behind what the winning request saved.
    public Action? OnRejected { get; set; }

    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        SaveCount++;
        return Task.FromResult(0);
    }

    public Task<bool> TrySaveChangesAsync(CancellationToken cancellationToken)
    {
        SaveCount++;
        if (RejectByUniqueIndex)
        {
            OnRejected?.Invoke();
        }

        return Task.FromResult(!RejectByUniqueIndex);
    }

    public Task<bool> ExecuteInTransactionAsync(Func<CancellationToken, Task<bool>> work, CancellationToken cancellationToken) =>
        work(cancellationToken);
}

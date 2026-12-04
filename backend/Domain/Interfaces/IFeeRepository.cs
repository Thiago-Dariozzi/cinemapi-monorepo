using Domain.Entities;

namespace Domain.Interfaces;

public interface IFeeRepository : IBaseRepository<Fee>
{
    Task<Fee?> GetCurrentAsync(CancellationToken ct);

    // Tracked: used to unset it when another fee becomes current.
    Task<Fee?> GetCurrentForUpdateAsync(CancellationToken ct);
}

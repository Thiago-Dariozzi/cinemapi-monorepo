using Domain.Entities;
using Domain.Models;

namespace Domain.Interfaces;

// GetByIdAsync returns the tracked purchase with its tickets (to cancel it).
public interface IPurchaseRepository : IBaseRepository<Purchase>
{
    Task<PurchaseDetails?> GetDetailsAsync(Guid id, CancellationToken ct);

    // Newest first (by showtime start).
    Task<IReadOnlyList<PurchaseDetails>> GetByUserAsync(Guid userId, CancellationToken ct);

    // Newest first (by purchase date).
    Task<IReadOnlyList<PurchaseDetails>> SearchAsync(PurchaseFilter filter, CancellationToken ct);
}

using Application.DTOs.Purchases;
using Application.Services;

namespace Application.Interfaces;

public interface IPurchaseService
{
    Task<ServiceResult<PurchaseResponse>> CreateAsync(CreatePurchaseRequest request, CancellationToken ct);
    Task<IReadOnlyList<PurchaseResponse>> GetMineAsync(CancellationToken ct);
    Task<ServiceResult<PurchaseResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<IReadOnlyList<PurchaseResponse>>> SearchAsync(PurchaseSearchRequest request, CancellationToken ct);
    Task<ServiceResult<PurchaseResponse>> CancelMineAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<PurchaseResponse>> CancelAnyAsync(Guid id, CancellationToken ct);
}

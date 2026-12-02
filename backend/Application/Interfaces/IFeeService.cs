using Application.DTOs.Fees;
using Application.Services;

namespace Application.Interfaces;

public interface IFeeService
{
    // null when there is no current fee.
    Task<FeeResponse?> GetCurrentAsync(CancellationToken ct);
    Task<IReadOnlyList<FeeResponse>> GetAllAsync(CancellationToken ct);
    Task<ServiceResult<FeeResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<FeeResponse>> CreateAsync(CreateFeeRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateFeeRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}

using Application.DTOs.Screens;
using Application.Services;

namespace Application.Interfaces;

public interface IScreenService
{
    Task<IReadOnlyList<ScreenResponse>> GetAllAsync(CancellationToken ct);
    Task<ServiceResult<ScreenResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ScreenResponse> CreateAsync(CreateScreenRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateScreenRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}

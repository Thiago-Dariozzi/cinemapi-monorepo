using Application.DTOs.Genres;
using Application.Services;

namespace Application.Interfaces;

public interface IGenreService
{
    Task<IReadOnlyList<GenreResponse>> GetAllAsync(CancellationToken ct);
    Task<ServiceResult<GenreResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<GenreResponse>> CreateAsync(CreateGenreRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateGenreRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}

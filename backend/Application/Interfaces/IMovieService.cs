using Application.DTOs.Movies;
using Application.Services;

namespace Application.Interfaces;

public interface IMovieService
{
    Task<IReadOnlyList<MovieResponse>> GetAllAsync(CancellationToken ct);
    // Billboard: showing, of a genre (optional) and with showtimes that day (optional).
    Task<ServiceResult<IReadOnlyList<MovieResponse>>> GetShowingMoviesAsync(Guid? genreId, DateOnly? date, CancellationToken ct);
    Task<IReadOnlyList<MovieResponse>> GetByGenreAsync(Guid genreId, CancellationToken ct);
    Task<IReadOnlyList<MovieResponse>> GetByTitleAsync(string title, CancellationToken ct);
    Task<ServiceResult<MovieResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<ServiceResult<MovieResponse>> CreateAsync(CreateMovieRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateMovieRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}

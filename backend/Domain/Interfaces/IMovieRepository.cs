using Domain.Entities;

namespace Domain.Interfaces;

public interface IMovieRepository : IBaseRepository<Movie>
{
    Task<IReadOnlyList<Movie>> GetByTitleAsync(string title, CancellationToken ct);
    // genreId null = every genre.
    Task<IReadOnlyList<Movie>> GetShowingMoviesAsync(Guid? genreId, CancellationToken ct);
    Task<IReadOnlyList<Movie>> GetByGenreAsync(Guid genreId, CancellationToken ct);
    Task<int> CountByGenreAsync(Guid genreId, CancellationToken ct);

    // Includes deleted movies: an existing showtime still takes up the screen.
    Task<int?> GetDurationIncludingDeletedAsync(Guid movieId, CancellationToken ct);
}

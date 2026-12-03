using Application.DTOs.Movies;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public sealed class MovieService : IMovieService
{
    private readonly IMovieRepository _movieRepository;
    private readonly IGenreRepository _genreRepository;
    private readonly IShowtimeRepository _showtimeRepository;
    private readonly TimeProvider _timeProvider;
    private readonly IUnitOfWork _unitOfWork;

    private const string EntityName = "la película";

    public MovieService(
        IMovieRepository movieRepository,
        IGenreRepository genreRepository,
        IShowtimeRepository showtimeRepository,
        TimeProvider timeProvider,
        IUnitOfWork unitOfWork)
    {
        _movieRepository = movieRepository;
        _genreRepository = genreRepository;
        _showtimeRepository = showtimeRepository;
        _timeProvider = timeProvider;
        _unitOfWork = unitOfWork;
    }

    // With a date: only movies with a showtime that day that hasn't started yet. A past day has none.
    public async Task<ServiceResult<IReadOnlyList<MovieResponse>>> GetShowingMoviesAsync(Guid? genreId, DateOnly? date, CancellationToken ct)
    {
        if (date is { } requested && !DateRules.HasNextDay(requested))
        {
            return ServiceResult.BadRequest(DateRules.OutOfRangeMessage);
        }

        var movies = await _movieRepository.GetShowingMoviesAsync(genreId, ct);
        if (date is not { } day)
        {
            return ToResponses(movies);
        }

        var dayStart = day.ToDateTime(TimeOnly.MinValue);
        var now = _timeProvider.Now();
        // Same as GetUpcomingAsync and purchases: a showtime starting right now no longer counts.
        var from = now >= dayStart ? now.AddTicks(1) : dayStart;
        var to = dayStart.AddDays(1);
        if (from >= to)
        {
            return new List<MovieResponse>();
        }

        var withShowtimes = (await _showtimeRepository.GetMovieIdsWithShowtimesAsync(from, to, ct)).ToHashSet();
        return ToResponses(movies.Where(m => withShowtimes.Contains(m.Id)));
    }

    public async Task<IReadOnlyList<MovieResponse>> GetByGenreAsync(Guid genreId, CancellationToken ct) =>
        ToResponses(await _movieRepository.GetByGenreAsync(genreId, ct));

    public async Task<IReadOnlyList<MovieResponse>> GetByTitleAsync(string title, CancellationToken ct) =>
        ToResponses(await _movieRepository.GetByTitleAsync(title, ct));

    public async Task<IReadOnlyList<MovieResponse>> GetAllAsync(CancellationToken ct) =>
        ToResponses(await _movieRepository.GetAllAsync(ct));

    public async Task<ServiceResult<MovieResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var movie = await _movieRepository.GetByIdAsync(id, ct);
        return movie is null ? ServiceResult.NotFound(EntityName, id) : movie.ToResponse();
    }

    public async Task<ServiceResult<MovieResponse>> CreateAsync(CreateMovieRequest request, CancellationToken ct)
    {
        var movie = request.ToEntity();
        if (!await _genreRepository.ExistsAsync(movie.GenreId, ct))
        {
            return ServiceResult.InvalidReference("el género", movie.GenreId);
        }

        movie.Id = Guid.NewGuid();
        movie.IsActive = true;
        _movieRepository.Add(movie);
        await _unitOfWork.SaveChangesAsync(ct);
        return movie.ToResponse();
    }

    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateMovieRequest request, CancellationToken ct)
    {
        var movie = await _movieRepository.GetByIdAsync(id, ct);
        if (movie is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        // Only when it changes: a movie whose genre was deactivated can still be edited.
        var genreId = request.GenreId.GetValueOrDefault();
        if (request.GenreId != movie.GenreId && !await _genreRepository.ExistsAsync(genreId, ct))
        {
            return ServiceResult.InvalidReference("el género", genreId);
        }

        request.ApplyTo(movie);
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var movie = await _movieRepository.GetByIdAsync(id, ct);
        if (movie is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        movie.IsActive = false;
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    private static List<MovieResponse> ToResponses(IEnumerable<Movie> movies) =>
        movies.Select(m => m.ToResponse()).ToList();
}

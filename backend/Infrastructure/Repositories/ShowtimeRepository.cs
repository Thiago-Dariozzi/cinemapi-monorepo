using Domain.Entities;
using Domain.Interfaces;
using Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class ShowtimeRepository : BaseRepository<Showtime>, IShowtimeRepository
{
    public ShowtimeRepository(CinemAPIContext context)
        : base(context)
    {
    }

    public override async Task<IReadOnlyList<Showtime>> GetAllAsync(CancellationToken ct) =>
        await Context.Showtimes.AsNoTracking()
            .OrderBy(s => s.StartTime)
            .ToListAsync(ct);

    public async Task<IReadOnlyList<Showtime>> GetByMovieIdAsync(Guid movieId, CancellationToken ct) =>
        await Context.Showtimes.AsNoTracking()
            .Where(s => s.MovieId == movieId)
            .OrderBy(s => s.StartTime)
            .ToListAsync(ct);

    public async Task<IReadOnlyList<Showtime>> GetUpcomingAsync(Guid? movieId, DateTime after, CancellationToken ct) =>
        await Context.Showtimes.AsNoTracking()
            .Where(s => s.StartTime > after && (movieId == null || s.MovieId == movieId))
            .OrderBy(s => s.StartTime)
            .ToListAsync(ct);

    public async Task<IReadOnlyList<Guid>> GetMovieIdsWithShowtimesAsync(DateTime from, DateTime to, CancellationToken ct) =>
        await Context.Showtimes.AsNoTracking()
            .Where(s => s.StartTime >= from && s.StartTime < to && Context.Screens.Any(sc => sc.Id == s.ScreenId))
            .Select(s => s.MovieId)
            .Distinct()
            .ToListAsync(ct);

    public Task<bool> HasUpcomingByScreenAsync(Guid screenId, DateTime after, CancellationToken ct) =>
        Context.Showtimes.AnyAsync(s => s.ScreenId == screenId && s.StartTime > after, ct);

    // Range [day, day + 1) instead of StartTime.Date == date, so it can use the (ScreenId, StartTime) index.
    public async Task<IReadOnlyList<Showtime>> GetByScreenAndDateAsync(Guid screenId, DateTime date, CancellationToken ct)
    {
        var dayStart = date.Date;
        var dayEnd = dayStart.AddDays(1);
        return await Context.Showtimes.AsNoTracking()
            .Where(s => s.ScreenId == screenId && s.StartTime >= dayStart && s.StartTime < dayEnd)
            .OrderBy(s => s.StartTime)
            .ToListAsync(ct);
    }

    // IgnoreQueryFilters on purpose: if the movie was deleted but the showtime is still active, the screen stays
    // taken for its whole duration (the FK guarantees the movie exists). It turns off the filters of the WHOLE
    // query, so s.IsActive is explicit: without it, a deleted showtime kept blocking the screen.
    public async Task<IReadOnlyList<ShowtimeOccupancy>> GetOccupancyByScreenAsync(
        Guid screenId, DateTime from, DateTime to, CancellationToken ct)
    {
        var rows = await Context.Showtimes.AsNoTracking()
            .Where(s => s.IsActive && s.ScreenId == screenId && s.StartTime >= from && s.StartTime < to)
            .OrderBy(s => s.StartTime)
            .Join(Context.Movies.IgnoreQueryFilters(), s => s.MovieId, m => m.Id, (s, m) => new
            {
                s.Id,
                s.StartTime,
                m.DurationMinutes,
                m.Title,
            })
            .ToListAsync(ct);

        return rows.Select(r => new ShowtimeOccupancy(r.Id, r.StartTime, r.DurationMinutes, r.Title)).ToList();
    }
}

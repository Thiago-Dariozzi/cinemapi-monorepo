using Application.DTOs.Showtimes;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

// Orquesta IShowtimeRepository + IMovieRepository (necesito la duración de la
// película para calcular solapamientos) + IScreenRepository (la sala tiene que existir)
// + ITicketRepository (butacas vendidas: el mapa y lo que no se puede tocar de una función con ventas).
public sealed class ShowtimeService(
    IShowtimeRepository showtimeRepository,
    IMovieRepository movieRepository,
    IScreenRepository screenRepository,
    ITicketRepository ticketRepository,
    TimeProvider timeProvider,
    IUnitOfWork unitOfWork) : IShowtimeService
{
    private const string EntityName = "la función";

    public async Task<IReadOnlyList<ShowtimeResponse>> GetAllAsync(CancellationToken ct) =>
        ToResponses(await showtimeRepository.GetAllAsync(ct));

    public async Task<ServiceResult<ShowtimeResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var showtime = await showtimeRepository.GetByIdAsync(id, ct);
        return showtime is null ? ServiceResult.NotFound(EntityName, id) : showtime.ToResponse();
    }

    public async Task<IReadOnlyList<ShowtimeResponse>> GetByMovieIdAsync(Guid movieId, CancellationToken ct) =>
        ToResponses(await showtimeRepository.GetByMovieIdAsync(movieId, ct));

    // The ones that haven't started yet. Whether the movie is showing is reported by the seat map (IsOnSale)
    // and enforced by the purchase.
    public async Task<IReadOnlyList<ShowtimeResponse>> GetUpcomingAsync(Guid? movieId, CancellationToken ct) =>
        ToResponses(await showtimeRepository.GetUpcomingAsync(movieId, timeProvider.Now(), ct));

    public async Task<IReadOnlyList<ShowtimeResponse>> GetByScreenAndDateAsync(
        Guid screenId, DateOnly date, CancellationToken ct) =>
        ToResponses(await showtimeRepository.GetByScreenAndDateAsync(screenId, date.ToDateTime(TimeOnly.MinValue), ct));

    public async Task<ServiceResult<SeatMapResponse>> GetSeatMapAsync(Guid id, CancellationToken ct)
    {
        var showtime = await showtimeRepository.GetByIdAsync(id, ct);
        if (showtime is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var screen = await screenRepository.GetByIdAsync(showtime.ScreenId, ct);
        if (screen is null)
        {
            return ServiceResult.BadRequest("La sala de esta función no está disponible.");
        }

        var movie = await movieRepository.GetByIdAsync(showtime.MovieId, ct);
        var taken = await ticketRepository.GetTakenSeatsAsync(id, ct);
        var isOnSale = movie is { IsShowing: true } && showtime.StartTime > timeProvider.Now();

        return new SeatMapResponse(
            showtime.Id,
            showtime.MovieId,
            movie?.Title ?? "Película no disponible",
            screen.Id,
            screen.Name,
            showtime.StartTime,
            showtime.Price,
            screen.Rows,
            screen.SeatsPerRow,
            isOnSale,
            taken.Select(s => new SeatResponse(s.Row, s.Number)).ToList());
    }

    // Three queries in total (showtimes, screens and sales per showtime), never one per showtime.
    // Showtimes of a deactivated screen aren't listed: they have no seat map.
    public async Task<ServiceResult<IReadOnlyList<ShowtimeDayResponse>>> GetScheduleByMovieAsync(Guid movieId, CancellationToken ct)
    {
        var movie = await movieRepository.GetByIdAsync(movieId, ct);
        if (movie is null)
        {
            return ServiceResult.NotFound("la película", movieId);
        }

        if (!movie.IsShowing)
        {
            return new List<ShowtimeDayResponse>();
        }

        var now = timeProvider.Now();
        var showtimes = await showtimeRepository.GetUpcomingAsync(movieId, now, ct);
        if (showtimes.Count == 0)
        {
            return new List<ShowtimeDayResponse>();
        }

        var screens = (await screenRepository.GetAllAsync(ct)).ToDictionary(s => s.Id);
        var sold = await ticketRepository.CountSoldByShowtimeAsync(movieId, now, ct);

        return showtimes
            .Where(s => screens.ContainsKey(s.ScreenId))
            .Select(s =>
            {
                var screen = screens[s.ScreenId];
                var available = Math.Max(0, screen.Capacity - sold.GetValueOrDefault(s.Id));
                return new ShowtimeAvailabilityResponse(s.Id, s.StartTime, screen.Id, screen.Name, s.Price, screen.Capacity, available);
            })
            .GroupBy(s => DateOnly.FromDateTime(s.StartTime))
            .Select(day => new ShowtimeDayResponse(day.Key, day.ToList()))
            .ToList();
    }

    public async Task<ServiceResult<ShowtimeResponse>> CreateAsync(CreateShowtimeRequest request, CancellationToken ct)
    {
        var showtime = request.ToEntity();
        showtime.Id = Guid.NewGuid();
        showtime.IsActive = true;
        if (await ValidateNoOverlapAsync(showtime, previous: null, ct) is { IsSuccess: false } overlap)
        {
            return overlap;
        }

        showtimeRepository.Add(showtime);
        await unitOfWork.SaveChangesAsync(ct);
        return showtime.ToResponse();
    }

    // Validates the new data before touching the tracked entity (the overlap check excludes its own Id).
    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateShowtimeRequest request, CancellationToken ct)
    {
        var existing = await showtimeRepository.GetByIdAsync(id, ct);
        if (existing is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var updated = request.ToEntity(id);
        // With sold tickets the time, screen and movie can't change: the tickets would no longer match what
        // was bought. The price can, because each ticket keeps the price paid.
        var changesWhatWasSold = updated.ScreenId != existing.ScreenId
            || updated.MovieId != existing.MovieId
            || updated.StartTime != existing.StartTime;
        if (changesWhatWasSold && await ticketRepository.HasSoldTicketsAsync(id, ct))
        {
            return ServiceResult.Conflict(
                "La función tiene entradas vendidas: no se puede cambiar el horario, la sala ni la película.");
        }

        if (await ValidateNoOverlapAsync(updated, previous: existing, ct) is { IsSuccess: false } overlap)
        {
            return overlap;
        }

        existing.MovieId = updated.MovieId;
        existing.ScreenId = updated.ScreenId;
        existing.StartTime = updated.StartTime;
        existing.Price = updated.Price;
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var showtime = await showtimeRepository.GetByIdAsync(id, ct);
        if (showtime is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (await ticketRepository.HasSoldTicketsAsync(id, ct))
        {
            return ServiceResult.Conflict("La función tiene entradas vendidas: cancelá esas compras antes de borrarla.");
        }

        showtime.IsActive = false;
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    private static List<ShowtimeResponse> ToResponses(IEnumerable<Showtime> showtimes) =>
        showtimes.Select(s => s.ToResponse()).ToList();

    // A showtime takes [StartTime, StartTime + movie duration + CleaningBufferMinutes]; two of them clash if
    // they overlap at all (touching exactly at the edge doesn't). On an edit only the references that change
    // are checked: a showtime of a deactivated movie can still be rescheduled.
    private async Task<ServiceResult> ValidateNoOverlapAsync(Showtime showtime, Showtime? previous, CancellationToken ct)
    {
        int? durationMinutes = showtime.MovieId != previous?.MovieId
            ? (await movieRepository.GetByIdAsync(showtime.MovieId, ct))?.DurationMinutes
            : await movieRepository.GetDurationIncludingDeletedAsync(showtime.MovieId, ct);
        if (durationMinutes is null)
        {
            return ServiceResult.InvalidReference("la película", showtime.MovieId);
        }

        if (showtime.ScreenId != previous?.ScreenId && !await screenRepository.ExistsAsync(showtime.ScreenId, ct))
        {
            return ServiceResult.InvalidReference("la sala", showtime.ScreenId);
        }

        var newStart = showtime.StartTime;
        var newEnd = newStart.AddMinutes(durationMinutes.Value + Showtime.CleaningBufferMinutes);

        // Candidates start up to 24 h before (no movie lasts a day, so last night's showtime crossing
        // midnight is included) and up to the end of the new one.
        var occupied = await showtimeRepository.GetOccupancyByScreenAsync(
            showtime.ScreenId, newStart.AddDays(-1), newEnd, ct);

        foreach (var other in occupied.Where(o => o.ShowtimeId != showtime.Id))
        {
            var otherEnd = other.StartTime.AddMinutes(other.DurationMinutes + Showtime.CleaningBufferMinutes);
            // Classic interval overlap; with < (not <=) touching at the edge doesn't count.
            if (newStart < otherEnd && other.StartTime < newEnd)
            {
                return ServiceResult.Conflict(
                    $"La sala ya tiene programada la función '{other.MovieTitle}' " +
                    $"(Showtime Id {other.ShowtimeId}) de {other.StartTime:HH:mm} a {otherEnd:HH:mm} el " +
                    $"{other.StartTime:dd/MM/yyyy}; esta función se superpone con esa franja.");
            }
        }

        return ServiceResult.Ok();
    }
}

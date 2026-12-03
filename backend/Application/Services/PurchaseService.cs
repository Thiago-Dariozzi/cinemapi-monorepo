using Application.DTOs.Purchases;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;
using Domain.Models;

namespace Application.Services;

// Buying and cancelling tickets. A client buys for themselves (the user comes from the token) and only sees
// and cancels their own purchases; staff see every sale and cancel any of them, with no time limit.
public sealed class PurchaseService : IPurchaseService
{
    private readonly IPurchaseRepository _purchaseRepository;
    private readonly IShowtimeRepository _showtimeRepository;
    private readonly IMovieRepository _movieRepository;
    private readonly IScreenRepository _screenRepository;
    private readonly ITicketRepository _ticketRepository;
    private readonly IFeeRepository _feeRepository;
    private readonly ICurrentUser _currentUser;
    private readonly TimeProvider _timeProvider;
    private readonly IUnitOfWork _unitOfWork;

    public const int MaxSeatsPerPurchase = 10;

    // A client can cancel while there are MORE than 2 hours left before the showtime.
    public static readonly TimeSpan ClientCancellationNotice = TimeSpan.FromHours(2);

    private const string EntityName = "la compra";

    public PurchaseService(
        IPurchaseRepository purchaseRepository,
        IShowtimeRepository showtimeRepository,
        IMovieRepository movieRepository,
        IScreenRepository screenRepository,
        ITicketRepository ticketRepository,
        IFeeRepository feeRepository,
        ICurrentUser currentUser,
        TimeProvider timeProvider,
        IUnitOfWork unitOfWork)
    {
        _purchaseRepository = purchaseRepository;
        _showtimeRepository = showtimeRepository;
        _movieRepository = movieRepository;
        _screenRepository = screenRepository;
        _ticketRepository = ticketRepository;
        _feeRepository = feeRepository;
        _currentUser = currentUser;
        _timeProvider = timeProvider;
        _unitOfWork = unitOfWork;
    }

    private bool IsStaff => Roles.IsStaff(_currentUser.Role);

    public async Task<ServiceResult<PurchaseResponse>> CreateAsync(CreatePurchaseRequest request, CancellationToken ct)
    {
        // [Required] doesn't validate the items: "seats":[null] gets here.
        if (request.Seats?.Any(s => s is null) == true)
        {
            return ServiceResult.BadRequest("Cada butaca tiene que indicar fila y número.");
        }

        var seats = (request.Seats ?? []).Select(s => new Seat(s!.Row, s.Number)).ToList();
        if (CheckSeatCount(seats) is { IsSuccess: false } badCount)
        {
            return badCount;
        }

        var showtimeId = request.ShowtimeId.GetValueOrDefault();
        var showtime = await _showtimeRepository.GetByIdAsync(showtimeId, ct);
        if (showtime is null)
        {
            return ServiceResult.InvalidReference("la función", showtimeId);
        }

        var now = _timeProvider.Now();
        if (showtime.StartTime <= now)
        {
            return ServiceResult.BadRequest("La función ya empezó: no se pueden comprar entradas.");
        }

        var movie = await _movieRepository.GetByIdAsync(showtime.MovieId, ct);
        if (movie is not { IsShowing: true })
        {
            return ServiceResult.BadRequest("La película de esta función no está en cartelera.");
        }

        var screen = await _screenRepository.GetByIdAsync(showtime.ScreenId, ct);
        if (screen is null)
        {
            return ServiceResult.BadRequest("La sala de esta función no está disponible.");
        }

        if (CheckSeatsExist(seats, screen) is { IsSuccess: false } missing)
        {
            return missing;
        }

        if (await CheckSeatsAreFreeAsync(showtime.Id, seats, ct) is { IsSuccess: false } taken)
        {
            return taken;
        }

        var purchase = await BuildPurchaseAsync(showtime, seats, now, ct);
        _purchaseRepository.Add(purchase);
        // Another purchase may take one of these seats between the check and the save: the unique index decides.
        if (!await _unitOfWork.TrySaveChangesAsync(ct))
        {
            return ServiceResult.Conflict("Alguna de las butacas elegidas se acaba de vender. Actualizá el mapa y elegí otras.");
        }

        return await GetResponseAsync(purchase.Id, now, ct);
    }

    public async Task<IReadOnlyList<PurchaseResponse>> GetMineAsync(CancellationToken ct)
    {
        var now = _timeProvider.Now();
        return (await _purchaseRepository.GetByUserAsync(_currentUser.Id, ct)).Select(p => ToResponse(p, now)).ToList();
    }

    public async Task<ServiceResult<PurchaseResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var purchase = await _purchaseRepository.GetDetailsAsync(id, ct);
        if (purchase is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (!IsStaff && purchase.UserId != _currentUser.Id)
        {
            return ServiceResult.Forbidden("Solo podés ver tus propias compras.");
        }

        return ToResponse(purchase, _timeProvider.Now());
    }

    public async Task<ServiceResult<IReadOnlyList<PurchaseResponse>>> SearchAsync(PurchaseSearchRequest request, CancellationToken ct)
    {
        if (request.Status is not (null or PurchaseStatus.Confirmed or PurchaseStatus.Cancelled))
        {
            return ServiceResult.BadRequest($"El estado '{request.Status}' no existe. Usá {PurchaseStatus.Confirmed} o {PurchaseStatus.Cancelled}.");
        }

        if (request.From > request.To)
        {
            return ServiceResult.BadRequest("La fecha 'desde' no puede ser posterior a la fecha 'hasta'.");
        }

        if (request.To is { } last && !DateRules.HasNextDay(last))
        {
            return ServiceResult.BadRequest(DateRules.OutOfRangeMessage);
        }

        // Whole days: [From 00:00, To + 1 day 00:00).
        var filter = new PurchaseFilter(
            request.MovieId,
            request.ShowtimeId,
            request.From?.ToDateTime(TimeOnly.MinValue),
            request.To?.AddDays(1).ToDateTime(TimeOnly.MinValue),
            request.Status);
        var now = _timeProvider.Now();
        return (await _purchaseRepository.SearchAsync(filter, ct)).Select(p => ToResponse(p, now)).ToList();
    }

    // A client cancels only their own purchases, up to 2 hours before.
    public async Task<ServiceResult<PurchaseResponse>> CancelMineAsync(Guid id, CancellationToken ct)
    {
        var purchase = await _purchaseRepository.GetByIdAsync(id, ct);
        if (purchase is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (purchase.UserId != _currentUser.Id)
        {
            return ServiceResult.Forbidden("Solo podés cancelar tus propias compras.");
        }

        // After the owner check: for someone else's purchase, the 409 would tell a client that it exists.
        if (purchase.IsCancelled)
        {
            return AlreadyCancelled();
        }

        var now = _timeProvider.Now();
        var showtime = await _showtimeRepository.GetByIdAsync(purchase.ShowtimeId, ct);
        if (showtime is null || !IsBeforeClientDeadline(showtime.StartTime, now))
        {
            return ServiceResult.BadRequest("Las compras se pueden cancelar hasta 2 horas antes de la función.");
        }

        return await CancelAsync(purchase, now, ct);
    }

    // Staff cancel any purchase, with no time limit. The endpoint policy already requires it; the service
    // checks it again so it doesn't depend only on the route.
    public async Task<ServiceResult<PurchaseResponse>> CancelAnyAsync(Guid id, CancellationToken ct)
    {
        if (!IsStaff)
        {
            return ServiceResult.Forbidden("Solo el staff puede cancelar compras de otros clientes.");
        }

        var purchase = await _purchaseRepository.GetByIdAsync(id, ct);
        if (purchase is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (purchase.IsCancelled)
        {
            return AlreadyCancelled();
        }

        return await CancelAsync(purchase, _timeProvider.Now(), ct);
    }

    private static ServiceResult AlreadyCancelled() => ServiceResult.Conflict("La compra ya estaba cancelada.");

    private async Task<PurchaseResponse> CancelAsync(Purchase purchase, DateTime now, CancellationToken ct)
    {
        purchase.Status = PurchaseStatus.Cancelled;
        purchase.CancelledAt = now;
        foreach (var ticket in purchase.Tickets)
        {
            ticket.IsCancelled = true;
        }

        await _unitOfWork.SaveChangesAsync(ct);
        return await GetResponseAsync(purchase.Id, now, ct);
    }

    private static ServiceResult CheckSeatCount(List<Seat> seats)
    {
        if (seats.Count is 0 or > MaxSeatsPerPurchase)
        {
            return ServiceResult.BadRequest($"Elegí entre 1 y {MaxSeatsPerPurchase} butacas por compra.");
        }

        var repeated = seats.GroupBy(s => s).Where(g => g.Count() > 1).Select(g => g.Key).ToList();
        if (repeated.Count > 0)
        {
            return ServiceResult.BadRequest(repeated.Count == 1
                ? $"Elegiste más de una vez la butaca {SeatLabels.Join(repeated)}."
                : $"Elegiste más de una vez las butacas {SeatLabels.Join(repeated)}.");
        }

        return ServiceResult.Ok();
    }

    private static ServiceResult CheckSeatsExist(List<Seat> seats, Screen screen)
    {
        var missing = seats.Where(s => !screen.HasSeat(s.Row, s.Number)).ToList();
        if (missing.Count > 0)
        {
            return ServiceResult.BadRequest(
                $"La sala \"{screen.Name}\" no tiene la butaca {SeatLabels.Join(missing)} " +
                $"(filas A a {(char)('A' + screen.Rows - 1)}, butacas 1 a {screen.SeatsPerRow}).");
        }

        return ServiceResult.Ok();
    }

    private async Task<ServiceResult> CheckSeatsAreFreeAsync(Guid showtimeId, List<Seat> seats, CancellationToken ct)
    {
        var taken = (await _ticketRepository.GetTakenSeatsAsync(showtimeId, ct)).ToHashSet();
        var conflicts = seats.Where(taken.Contains).ToList();
        if (conflicts.Count > 0)
        {
            return ServiceResult.Conflict(conflicts.Count == 1
                ? $"La butaca {SeatLabels.Join(conflicts)} ya está vendida. Elegí otra."
                : $"Las butacas {SeatLabels.Join(conflicts)} ya están vendidas. Elegí otras.");
        }

        return ServiceResult.Ok();
    }

    // Amounts are stored: if the showtime price or the current fee changes later, the purchase isn't
    // recalculated.
    private async Task<Purchase> BuildPurchaseAsync(Showtime showtime, List<Seat> seats, DateTime now, CancellationToken ct)
    {
        var fee = await _feeRepository.GetCurrentAsync(ct);
        var subtotal = showtime.Price * seats.Count;
        var feeAmount = fee?.CalculateFor(subtotal) ?? 0m;
        var purchaseId = Guid.NewGuid();

        return new Purchase
        {
            Id = purchaseId,
            UserId = _currentUser.Id,
            ShowtimeId = showtime.Id,
            CreatedAt = now,
            Subtotal = subtotal,
            FeeId = fee?.Id,
            FeeAmount = feeAmount,
            Total = subtotal + feeAmount,
            Status = PurchaseStatus.Confirmed,
            IsActive = true,
            Tickets = seats.Select(s => new Ticket
            {
                Id = Guid.NewGuid(),
                PurchaseId = purchaseId,
                ShowtimeId = showtime.Id,
                SeatRow = s.Row,
                SeatNumber = s.Number,
                Price = showtime.Price,
                IsActive = true,
            }).ToList(),
        };
    }

    // Only called right after saving the purchase, so it always exists.
    private async Task<PurchaseResponse> GetResponseAsync(Guid id, DateTime now, CancellationToken ct)
    {
        var purchase = await _purchaseRepository.GetDetailsAsync(id, ct)
            ?? throw new InvalidOperationException($"Purchase {id} was saved but could not be read back.");
        return ToResponse(purchase, now);
    }

    private PurchaseResponse ToResponse(PurchaseDetails purchase, DateTime now) =>
        purchase.ToResponse(canCancel: purchase.Status == PurchaseStatus.Confirmed
            && (IsStaff || IsBeforeClientDeadline(purchase.StartTime, now)));

    private static bool IsBeforeClientDeadline(DateTime startTime, DateTime now) =>
        startTime - now > ClientCancellationNotice;
}

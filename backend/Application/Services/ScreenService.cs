using Application.DTOs.Screens;
using Application.Interfaces;
using Application.Mappings;
using Domain.Interfaces;

namespace Application.Services;

public sealed class ScreenService : IScreenService
{
    private readonly IScreenRepository _screenRepository;
    private readonly IShowtimeRepository _showtimeRepository;
    private readonly ITicketRepository _ticketRepository;
    private readonly TimeProvider _timeProvider;
    private readonly IUnitOfWork _unitOfWork;

    private const string EntityName = "la sala";

    public ScreenService(
        IScreenRepository screenRepository,
        IShowtimeRepository showtimeRepository,
        ITicketRepository ticketRepository,
        TimeProvider timeProvider,
        IUnitOfWork unitOfWork)
    {
        _screenRepository = screenRepository;
        _showtimeRepository = showtimeRepository;
        _ticketRepository = ticketRepository;
        _timeProvider = timeProvider;
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<ScreenResponse>> GetAllAsync(CancellationToken ct) =>
        (await _screenRepository.GetAllAsync(ct)).Select(s => s.ToResponse()).ToList();

    public async Task<ServiceResult<ScreenResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var screen = await _screenRepository.GetByIdAsync(id, ct);
        return screen is null ? ServiceResult.NotFound(EntityName, id) : screen.ToResponse();
    }

    public async Task<ScreenResponse> CreateAsync(CreateScreenRequest request, CancellationToken ct)
    {
        var screen = request.ToEntity();
        screen.Id = Guid.NewGuid();
        screen.IsActive = true;
        _screenRepository.Add(screen);
        await _unitOfWork.SaveChangesAsync(ct);
        return screen.ToResponse();
    }

    // Shrinking the screen can't leave someone who already bought for an upcoming showtime without a seat.
    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateScreenRequest request, CancellationToken ct)
    {
        var screen = await _screenRepository.GetByIdAsync(id, ct);
        if (screen is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var shrinks = request.Rows < screen.Rows || request.SeatsPerRow < screen.SeatsPerRow;
        if (shrinks && await _ticketRepository.HasSoldSeatsOutsideAsync(id, request.Rows, request.SeatsPerRow, _timeProvider.Now(), ct))
        {
            return ServiceResult.Conflict(
                "Hay entradas vendidas para funciones próximas en butacas que quedarían fuera de la sala. " +
                "Cancelá esas compras o mantené el tamaño.");
        }

        request.ApplyTo(screen);
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // An upcoming showtime in a deactivated screen would have no seat map. Showtimes with sold tickets
    // can't be deleted or moved, so checking upcoming showtimes is enough; one that already started doesn't count.
    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var screen = await _screenRepository.GetByIdAsync(id, ct);
        if (screen is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (await _showtimeRepository.HasUpcomingByScreenAsync(id, _timeProvider.Now(), ct))
        {
            return ServiceResult.Conflict(
                "La sala tiene funciones próximas: borralas antes de darla de baja (si tienen entradas vendidas, cancelá primero esas compras).");
        }

        screen.IsActive = false;
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }
}

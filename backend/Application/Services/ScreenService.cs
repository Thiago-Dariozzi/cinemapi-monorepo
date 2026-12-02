using Application.DTOs.Screens;
using Application.Interfaces;
using Application.Mappings;
using Domain.Interfaces;

namespace Application.Services;

public sealed class ScreenService(
    IScreenRepository screenRepository,
    IShowtimeRepository showtimeRepository,
    ITicketRepository ticketRepository,
    TimeProvider timeProvider,
    IUnitOfWork unitOfWork) : IScreenService
{
    private const string EntityName = "la sala";

    public async Task<IReadOnlyList<ScreenResponse>> GetAllAsync(CancellationToken ct) =>
        (await screenRepository.GetAllAsync(ct)).Select(s => s.ToResponse()).ToList();

    public async Task<ServiceResult<ScreenResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var screen = await screenRepository.GetByIdAsync(id, ct);
        return screen is null ? ServiceResult.NotFound(EntityName, id) : screen.ToResponse();
    }

    public async Task<ScreenResponse> CreateAsync(CreateScreenRequest request, CancellationToken ct)
    {
        var screen = request.ToEntity();
        screen.Id = Guid.NewGuid();
        screen.IsActive = true;
        screenRepository.Add(screen);
        await unitOfWork.SaveChangesAsync(ct);
        return screen.ToResponse();
    }

    // Shrinking the screen can't leave someone who already bought for an upcoming showtime without a seat.
    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateScreenRequest request, CancellationToken ct)
    {
        var screen = await screenRepository.GetByIdAsync(id, ct);
        if (screen is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var shrinks = request.Rows < screen.Rows || request.SeatsPerRow < screen.SeatsPerRow;
        if (shrinks && await ticketRepository.HasSoldSeatsOutsideAsync(id, request.Rows, request.SeatsPerRow, timeProvider.Now(), ct))
        {
            return ServiceResult.Conflict(
                "Hay entradas vendidas para funciones próximas en butacas que quedarían fuera de la sala. " +
                "Cancelá esas compras o mantené el tamaño.");
        }

        request.ApplyTo(screen);
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // An upcoming showtime in a deactivated screen would have no seat map. Showtimes with sold tickets
    // can't be deleted or moved, so checking upcoming showtimes is enough; one that already started doesn't count.
    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var screen = await screenRepository.GetByIdAsync(id, ct);
        if (screen is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        if (await showtimeRepository.HasUpcomingByScreenAsync(id, timeProvider.Now(), ct))
        {
            return ServiceResult.Conflict(
                "La sala tiene funciones próximas: borralas antes de darla de baja (si tienen entradas vendidas, cancelá primero esas compras).");
        }

        screen.IsActive = false;
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }
}

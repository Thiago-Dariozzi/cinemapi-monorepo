using System.ComponentModel.DataAnnotations;

namespace Application.DTOs.Purchases;

// The user comes from the token and the prices from the showtime and the current fee: the client only picks
// the showtime and the seats.
public sealed record CreatePurchaseRequest(
    [Required(ErrorMessage = "La función es obligatoria.")]
    Guid? ShowtimeId,
    [Required(ErrorMessage = "Elegí al menos una butaca.")]
    IReadOnlyList<SeatRequest>? Seats);

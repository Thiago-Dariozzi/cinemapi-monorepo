using System.ComponentModel.DataAnnotations;
using Domain.Entities;

namespace Application.DTOs.Purchases;

// Row 1 = "A". The service checks that the seat exists in the showtime's screen.
public sealed record SeatRequest(
    [Range(1, Screen.MaxRows, ErrorMessage = "La fila debe estar entre 1 y 26.")]
    int Row,
    [Range(1, Screen.MaxSeatsPerRow, ErrorMessage = "El número de butaca debe estar entre 1 y 40.")]
    int Number);

using Domain.Models;

namespace Application.Services;

// How seats are named in messages: row letter (1 = "A") plus number, like the front end.
internal static class SeatLabels
{
    public static string Of(int row, int number) => $"{(char)('A' + row - 1)}{number}";

    public static string Of(Seat seat) => Of(seat.Row, seat.Number);

    public static string Join(IEnumerable<Seat> seats) => string.Join(", ", seats.Select(Of));
}

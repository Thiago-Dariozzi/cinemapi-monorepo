using Application.DTOs.Reports;
using Application.Interfaces;
using Domain.Interfaces;

namespace Application.Services;

// Staff reports. The database does the sums and counts (IReportRepository); here the totals are built from
// the already grouped rows (one per movie or per showtime) and the percentages are calculated.
public sealed class ReportService : IReportService
{
    private readonly IReportRepository _reportRepository;

    // A longer range would still work, but it stops being a useful report and loads the database.
    public const int MaxSalesRangeDays = 366;

    public ReportService(IReportRepository reportRepository)
    {
        _reportRepository = reportRepository;
    }

    public async Task<ServiceResult<SalesReportResponse>> GetSalesAsync(SalesReportRequest request, CancellationToken ct)
    {
        var from = request.From.GetValueOrDefault();
        var to = request.To.GetValueOrDefault();
        if (!DateRules.HasNextDay(to))
        {
            return ServiceResult.BadRequest(DateRules.OutOfRangeMessage);
        }

        if (from > to)
        {
            return ServiceResult.BadRequest("La fecha 'desde' no puede ser posterior a la fecha 'hasta'.");
        }

        if (to.DayNumber - from.DayNumber >= MaxSalesRangeDays)
        {
            return ServiceResult.BadRequest($"El rango del reporte no puede superar los {MaxSalesRangeDays} días.");
        }

        // Whole days: [from 00:00, to + 1 day 00:00).
        var start = from.ToDateTime(TimeOnly.MinValue);
        var end = to.AddDays(1).ToDateTime(TimeOnly.MinValue);
        var byMovie = (await _reportRepository.GetSalesByMovieAsync(start, end, ct))
            .OrderByDescending(m => m.Total)
            .ThenBy(m => m.MovieTitle)
            .Select(m => new MovieSalesResponse(m.MovieId, m.MovieTitle, m.Purchases, m.TicketsSold, m.Subtotal, m.FeeAmount, m.Total))
            .ToList();
        var cancelled = await _reportRepository.CountCancelledTicketsAsync(start, end, ct);

        return new SalesReportResponse(
            from,
            to,
            byMovie.Sum(m => m.Purchases),
            byMovie.Sum(m => m.TicketsSold),
            cancelled,
            byMovie.Sum(m => m.TicketRevenue),
            byMovie.Sum(m => m.FeesCollected),
            byMovie.Sum(m => m.TotalRevenue),
            byMovie);
    }

    // Capacity is the screen's current one: if it shrank after a past showtime, its percentage can go over
    // 100 % (reported as is, not capped).
    public async Task<ServiceResult<OccupancyReportResponse>> GetOccupancyAsync(OccupancyReportRequest request, CancellationToken ct)
    {
        var date = request.Date.GetValueOrDefault();
        if (!DateRules.HasNextDay(date))
        {
            return ServiceResult.BadRequest(DateRules.OutOfRangeMessage);
        }

        var start = date.ToDateTime(TimeOnly.MinValue);
        var showtimes = (await _reportRepository.GetShowtimeSeatsAsync(start, start.AddDays(1), ct))
            .Select(s => new ShowtimeOccupancyResponse(
                s.ShowtimeId, s.StartTime, s.MovieId, s.MovieTitle, s.ScreenId, s.ScreenName,
                s.Capacity, s.SoldSeats, Percentage(s.SoldSeats, s.Capacity)))
            .ToList();

        var totalSeats = showtimes.Sum(s => s.TotalSeats);
        var soldSeats = showtimes.Sum(s => s.SoldSeats);
        return new OccupancyReportResponse(date, totalSeats, soldSeats, Percentage(soldSeats, totalSeats), showtimes);
    }

    private static decimal Percentage(int part, int whole) =>
        whole == 0 ? 0m : Math.Round(part * 100m / whole, 1, MidpointRounding.AwayFromZero);
}

using Application.DTOs.Reports;
using Application.Interfaces;
using Infrastructure.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebApi.Controllers;

// Plural on purpose: the required route is /api/reports.
[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = Policies.Staff)]
public sealed class ReportsController : ControllerBase
{
    private readonly IReportService _reportService;

    public ReportsController(IReportService reportService)
    {
        _reportService = reportService;
    }

    // GET api/reports/sales?from=2026-10-01&to=2026-10-31: purchase days, both included.
    [HttpGet("sales")]
    [ProducesResponseType<SalesReportResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<SalesReportResponse>> GetSales([FromQuery] SalesReportRequest request, CancellationToken ct)
    {
        var result = await _reportService.GetSalesAsync(request, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // GET api/reports/occupancy?date=2026-10-27: showtimes starting that day.
    [HttpGet("occupancy")]
    [ProducesResponseType<OccupancyReportResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<OccupancyReportResponse>> GetOccupancy([FromQuery] OccupancyReportRequest request, CancellationToken ct)
    {
        var result = await _reportService.GetOccupancyAsync(request, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }
}

using Application.DTOs.Showtimes;
using Application.Interfaces;
using Infrastructure.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding;

namespace WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = Policies.Staff)]
public sealed class ShowtimeController : ControllerBase
{
    private readonly IShowtimeService _showtimeService;

    public ShowtimeController(IShowtimeService showtimeService)
    {
        _showtimeService = showtimeService;
    }

    [AllowAnonymous]
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<ShowtimeResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ShowtimeResponse>>> GetShowtimes(CancellationToken ct) =>
        Ok(await _showtimeService.GetAllAsync(ct));

    [AllowAnonymous]
    [HttpGet("{id:guid}")]
    [ProducesResponseType<ShowtimeResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ShowtimeResponse>> GetShowtime(Guid id, CancellationToken ct)
    {
        var result = await _showtimeService.GetByIdAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // GET api/showtime/upcoming?movieId=...: the ones that haven't started yet.
    [AllowAnonymous]
    [HttpGet("upcoming")]
    [ProducesResponseType<IReadOnlyList<ShowtimeResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ShowtimeResponse>>> GetUpcoming([FromQuery] Guid? movieId, CancellationToken ct) =>
        Ok(await _showtimeService.GetUpcomingAsync(movieId, ct));

    // Seat map of the showtime: screen size and sold seats.
    [AllowAnonymous]
    [HttpGet("{id:guid}/seats")]
    [ProducesResponseType<SeatMapResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<SeatMapResponse>> GetSeats(Guid id, CancellationToken ct)
    {
        var result = await _showtimeService.GetSeatMapAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // Every showtime of a movie, whatever the screen or date.
    [AllowAnonymous]
    [HttpGet("movie/{movieId:guid}")]
    [ProducesResponseType<IReadOnlyList<ShowtimeResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ShowtimeResponse>>> GetByMovie(Guid movieId, CancellationToken ct) =>
        Ok(await _showtimeService.GetByMovieIdAsync(movieId, ct));

    // GET api/showtime/screen/{screenId}?date=2026-08-27: a screen's showtimes on one day.
    // BindRequired: without ?date it answers 400 instead of searching 01/01/0001.
    [AllowAnonymous]
    [HttpGet("screen/{screenId:guid}")]
    [ProducesResponseType<IReadOnlyList<ShowtimeResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<IReadOnlyList<ShowtimeResponse>>> GetByScreen(
        Guid screenId, [FromQuery, BindRequired] DateOnly date, CancellationToken ct) =>
        Ok(await _showtimeService.GetByScreenAndDateAsync(screenId, date, ct));

    // 409 if it overlaps another showtime on the same screen.
    [HttpPost]
    [ProducesResponseType<ShowtimeResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<ShowtimeResponse>> CreateShowtime(CreateShowtimeRequest request, CancellationToken ct)
    {
        var result = await _showtimeService.CreateAsync(request, ct);
        return result.Value is { } created
            ? CreatedAtAction(nameof(GetShowtime), new { id = created.Id }, created)
            : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> UpdateShowtime(Guid id, UpdateShowtimeRequest request, CancellationToken ct)
    {
        var result = await _showtimeService.UpdateAsync(id, request, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }

    // Soft delete: the service turns IsActive off instead of deleting the row.
    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> DeleteShowtime(Guid id, CancellationToken ct)
    {
        var result = await _showtimeService.DeleteAsync(id, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }
}

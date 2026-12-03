using Application.DTOs.Movies;
using Application.DTOs.Showtimes;
using Application.Interfaces;
using Infrastructure.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = Policies.Staff)]
public sealed class MovieController : ControllerBase
{
    private readonly IMovieService _movieService;
    private readonly IShowtimeService _showtimeService;
    private readonly IExternalMovieService _externalMovieService;

    public MovieController(
        IMovieService movieService,
        IShowtimeService showtimeService,
        IExternalMovieService externalMovieService)
    {
        _movieService = movieService;
        _showtimeService = showtimeService;
        _externalMovieService = externalMovieService;
    }

    // GET api/movie/active?genreId=...&date=2026-11-02: billboard; date keeps movies with showtimes that day.
    [AllowAnonymous]
    [HttpGet("active")]
    [ProducesResponseType<IReadOnlyList<MovieResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<IReadOnlyList<MovieResponse>>> GetShowingMovies(
        [FromQuery] Guid? genreId, [FromQuery] DateOnly? date, CancellationToken ct)
    {
        var result = await _movieService.GetShowingMoviesAsync(genreId, date, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // Upcoming showtimes of the movie grouped by day, with free seats.
    [AllowAnonymous]
    [HttpGet("{id:guid}/showtimes")]
    [ProducesResponseType<IReadOnlyList<ShowtimeDayResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyList<ShowtimeDayResponse>>> GetSchedule(Guid id, CancellationToken ct)
    {
        var result = await _showtimeService.GetScheduleByMovieAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    [AllowAnonymous]
    [HttpGet("genre/{genreId:guid}")]
    [ProducesResponseType<IReadOnlyList<MovieResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<MovieResponse>>> GetByGenre(Guid genreId, CancellationToken ct) =>
        Ok(await _movieService.GetByGenreAsync(genreId, ct));

    [AllowAnonymous]
    [HttpGet("title/{title}")]
    [ProducesResponseType<IReadOnlyList<MovieResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<MovieResponse>>> GetByTitle(string title, CancellationToken ct) =>
        Ok(await _movieService.GetByTitleAsync(title, ct));

    [AllowAnonymous]
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<MovieResponse>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<MovieResponse>>> GetAll(CancellationToken ct) =>
        Ok(await _movieService.GetAllAsync(ct));

    [AllowAnonymous]
    [HttpGet("{id:guid}")]
    [ProducesResponseType<MovieResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<MovieResponse>> GetById(Guid id, CancellationToken ct)
    {
        var result = await _movieService.GetByIdAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // GET api/movie/external?title=matrix: search in TMDB to prefill the movie form (no duration in the list).
    [HttpGet("external")]
    [ProducesResponseType<IReadOnlyList<ExternalMovieResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<IReadOnlyList<ExternalMovieResponse>>> SearchExternal([FromQuery] string? title, CancellationToken ct)
    {
        var result = await _externalMovieService.SearchAsync(title, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // The TMDB movie the staff picked, now with its duration.
    [HttpGet("external/{externalId:int}")]
    [ProducesResponseType<ExternalMovieResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<ExternalMovieResponse>> GetExternalById(int externalId, CancellationToken ct)
    {
        var result = await _externalMovieService.GetByIdAsync(externalId, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpPost]
    [ProducesResponseType<MovieResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<MovieResponse>> Add(CreateMovieRequest request, CancellationToken ct)
    {
        var result = await _movieService.CreateAsync(request, ct);
        return result.Value is { } created
            ? CreatedAtAction(nameof(GetById), new { id = created.Id }, created)
            : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        var result = await _movieService.DeleteAsync(id, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpPut("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> Update(Guid id, UpdateMovieRequest request, CancellationToken ct)
    {
        var result = await _movieService.UpdateAsync(id, request, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }
}

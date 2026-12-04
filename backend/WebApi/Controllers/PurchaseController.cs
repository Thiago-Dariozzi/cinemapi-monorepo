using Application.DTOs.Purchases;
using Application.Interfaces;
using Infrastructure.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebApi.Controllers;

// Class-level [Authorize]: client and staff share GET {id} (the service lets in the owner or staff).
// The exclusive endpoints carry their own policy.
[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class PurchaseController : ControllerBase
{
    private readonly IPurchaseService _purchaseService;

    public PurchaseController(IPurchaseService purchaseService)
    {
        _purchaseService = purchaseService;
    }

    // GET api/purchase?movieId=&showtimeId=&from=2026-10-01&to=2026-10-31&status=Confirmed
    [HttpGet]
    [Authorize(Policy = Policies.Staff)]
    [ProducesResponseType<IReadOnlyList<PurchaseResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<IReadOnlyList<PurchaseResponse>>> GetPurchases(
        [FromQuery] PurchaseSearchRequest filter, CancellationToken ct)
    {
        var result = await _purchaseService.SearchAsync(filter, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpGet("mine")]
    [Authorize(Policy = Policies.ClientOnly)]
    [ProducesResponseType<IReadOnlyList<PurchaseResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<IReadOnlyList<PurchaseResponse>>> GetMine(CancellationToken ct) =>
        Ok(await _purchaseService.GetMineAsync(ct));

    [HttpGet("{id:guid}")]
    [ProducesResponseType<PurchaseResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<PurchaseResponse>> GetPurchase(Guid id, CancellationToken ct)
    {
        var result = await _purchaseService.GetByIdAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // 409 if a seat is already sold (including two simultaneous purchases racing for it).
    [HttpPost]
    [Authorize(Policy = Policies.ClientOnly)]
    [ProducesResponseType<PurchaseResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<PurchaseResponse>> CreatePurchase(CreatePurchaseRequest request, CancellationToken ct)
    {
        var result = await _purchaseService.CreateAsync(request, ct);
        return result.Value is { } created
            ? CreatedAtAction(nameof(GetPurchase), new { id = created.Id }, created)
            : Problem(detail: result.Error, statusCode: result.Status);
    }

    // POST and not DELETE: the purchase isn't deleted, it changes state (and frees the seats).
    // A client cancels their own up to 2 hours before the showtime.
    [HttpPost("mine/{id:guid}/cancel")]
    [Authorize(Policy = Policies.ClientOnly)]
    [ProducesResponseType<PurchaseResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<PurchaseResponse>> CancelMyPurchase(Guid id, CancellationToken ct)
    {
        var result = await _purchaseService.CancelMineAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // Staff cancel any purchase, with no time limit.
    [HttpPost("{id:guid}/cancel")]
    [Authorize(Policy = Policies.Staff)]
    [ProducesResponseType<PurchaseResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<PurchaseResponse>> CancelPurchase(Guid id, CancellationToken ct)
    {
        var result = await _purchaseService.CancelAnyAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }
}

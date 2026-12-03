using Application.DTOs.Fees;
using Application.Interfaces;
using Infrastructure.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebApi.Controllers;

// Class-level [Authorize]: any signed-in user sees the current fee. The CRUD is SuperAdmin only.
[ApiController]
[Route("api/[controller]")]
[Authorize]
public sealed class FeeController : ControllerBase
{
    private readonly IFeeService _feeService;

    public FeeController(IFeeService feeService)
    {
        _feeService = feeService;
    }

    // The fee a new purchase will add (the client sees it before confirming). 204 if none is current.
    [HttpGet("current")]
    [ProducesResponseType<FeeResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<FeeResponse>> GetCurrent(CancellationToken ct) =>
        await _feeService.GetCurrentAsync(ct) is { } fee ? Ok(fee) : NoContent();

    [HttpGet]
    [Authorize(Policy = Policies.SuperAdminOnly)]
    [ProducesResponseType<IReadOnlyList<FeeResponse>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<IReadOnlyList<FeeResponse>>> GetFees(CancellationToken ct) =>
        Ok(await _feeService.GetAllAsync(ct));

    [HttpGet("{id:guid}")]
    [Authorize(Policy = Policies.SuperAdminOnly)]
    [ProducesResponseType<FeeResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<FeeResponse>> GetFee(Guid id, CancellationToken ct)
    {
        var result = await _feeService.GetByIdAsync(id, ct);
        return result.IsSuccess ? Ok(result.Value) : Problem(detail: result.Error, statusCode: result.Status);
    }

    // isCurrent = true makes it the current fee and unmarks the previous one.
    [HttpPost]
    [Authorize(Policy = Policies.SuperAdminOnly)]
    [ProducesResponseType<FeeResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<FeeResponse>> CreateFee(CreateFeeRequest request, CancellationToken ct)
    {
        var result = await _feeService.CreateAsync(request, ct);
        return result.Value is { } created
            ? CreatedAtAction(nameof(GetFee), new { id = created.Id }, created)
            : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpPut("{id:guid}")]
    [Authorize(Policy = Policies.SuperAdminOnly)]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> UpdateFee(Guid id, UpdateFeeRequest request, CancellationToken ct)
    {
        var result = await _feeService.UpdateAsync(id, request, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }

    [HttpDelete("{id:guid}")]
    [Authorize(Policy = Policies.SuperAdminOnly)]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> DeleteFee(Guid id, CancellationToken ct)
    {
        var result = await _feeService.DeleteAsync(id, ct);
        return result.IsSuccess ? NoContent() : Problem(detail: result.Error, statusCode: result.Status);
    }
}

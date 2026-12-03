using Application.DTOs.Fees;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

// Fee CRUD (SuperAdmin only). At most one fee is current: marking one unsets the previous one, and the
// filtered unique index on Fees.IsCurrent decides when two requests do it at the same time.
// Changing or deleting a fee doesn't touch past purchases: each one stores the amount it charged.
public sealed class FeeService : IFeeService
{
    private readonly IFeeRepository _feeRepository;
    private readonly IUnitOfWork _unitOfWork;

    private const string EntityName = "el cargo";
    private const string ConcurrentCurrentMessage = "Otro cargo se marcó como vigente al mismo tiempo. Recargá la lista y volvé a intentar.";
    private const string CentsMessage = "El porcentaje y el monto fijo admiten hasta 2 decimales.";

    public FeeService(IFeeRepository feeRepository, IUnitOfWork unitOfWork)
    {
        _feeRepository = feeRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<FeeResponse?> GetCurrentAsync(CancellationToken ct) =>
        (await _feeRepository.GetCurrentAsync(ct))?.ToResponse();

    // The current one first.
    public async Task<IReadOnlyList<FeeResponse>> GetAllAsync(CancellationToken ct) =>
        (await _feeRepository.GetAllAsync(ct))
            .OrderByDescending(f => f.IsCurrent)
            .ThenBy(f => f.Name)
            .Select(f => f.ToResponse())
            .ToList();

    public async Task<ServiceResult<FeeResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var fee = await _feeRepository.GetByIdAsync(id, ct);
        return fee is null ? ServiceResult.NotFound(EntityName, id) : fee.ToResponse();
    }

    public async Task<ServiceResult<FeeResponse>> CreateAsync(CreateFeeRequest request, CancellationToken ct)
    {
        var fee = request.ToEntity();
        if (!HasAtMostTwoDecimals(fee))
        {
            return ServiceResult.BadRequest(CentsMessage);
        }

        fee.Id = Guid.NewGuid();
        fee.IsActive = true;
        _feeRepository.Add(fee);
        var saved = await SaveAsync(fee, request.IsCurrent.GetValueOrDefault(), ct);
        return saved.IsSuccess ? fee.ToResponse() : saved;
    }

    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateFeeRequest request, CancellationToken ct)
    {
        var fee = await _feeRepository.GetByIdAsync(id, ct);
        if (fee is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        request.ApplyTo(fee);
        if (!HasAtMostTwoDecimals(fee))
        {
            return ServiceResult.BadRequest(CentsMessage);
        }

        return await SaveAsync(fee, request.IsCurrent.GetValueOrDefault(), ct);
    }

    // Deleting the current fee leaves the API without one until another is marked.
    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var fee = await _feeRepository.GetByIdAsync(id, ct);
        if (fee is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        fee.IsActive = false;
        fee.IsCurrent = false;
        await _unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // The filtered unique index is checked statement by statement and EF doesn't order the UPDATEs by it,
    // so the previous current fee is unmarked and saved first, then the rest, in one transaction.
    private async Task<ServiceResult> SaveAsync(Fee fee, bool isCurrent, CancellationToken ct)
    {
        var saved = await _unitOfWork.ExecuteInTransactionAsync(async token =>
        {
            if (isCurrent && !fee.IsCurrent)
            {
                var previous = await _feeRepository.GetCurrentForUpdateAsync(token);
                if (previous is not null)
                {
                    previous.IsCurrent = false;
                    if (!await _unitOfWork.TrySaveChangesAsync(token))
                    {
                        return false;
                    }
                }
            }

            fee.IsCurrent = isCurrent;
            return await _unitOfWork.TrySaveChangesAsync(token);
        }, ct);

        return saved ? ServiceResult.Ok() : ServiceResult.Conflict(ConcurrentCurrentMessage);
    }

    // The columns keep 2 decimals: with more, the database would round silently.
    private static bool HasAtMostTwoDecimals(Fee fee) =>
        decimal.Round(fee.Percentage, 2) == fee.Percentage && decimal.Round(fee.FixedAmount, 2) == fee.FixedAmount;
}

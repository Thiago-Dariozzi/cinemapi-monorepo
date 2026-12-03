using Application.DTOs.Reports;
using Application.Services;

namespace Application.Interfaces;

public interface IReportService
{
    Task<ServiceResult<SalesReportResponse>> GetSalesAsync(SalesReportRequest request, CancellationToken ct);
    Task<ServiceResult<OccupancyReportResponse>> GetOccupancyAsync(OccupancyReportRequest request, CancellationToken ct);
}

using System.ComponentModel.DataAnnotations;

namespace Application.DTOs.Reports;

// Purchase days, both included (like the sales filter).
public sealed record SalesReportRequest(
    [Required(ErrorMessage = "Indicá la fecha desde (from).")]
    DateOnly? From,
    [Required(ErrorMessage = "Indicá la fecha hasta (to).")]
    DateOnly? To);

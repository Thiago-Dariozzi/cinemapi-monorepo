namespace Domain.Entities;

// Stored as text in Purchases.Status and sent as text in the JSON.
public static class PurchaseStatus
{
    public const string Confirmed = "Confirmed";
    public const string Cancelled = "Cancelled";
}

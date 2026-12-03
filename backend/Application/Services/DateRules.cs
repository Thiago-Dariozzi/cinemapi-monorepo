namespace Application.Services;

// Day filters use the period [day 00:00, next day 00:00). 31/12/9999 has no next day: AddDays would throw
// and the API would answer 500 instead of 400.
internal static class DateRules
{
    public const string OutOfRangeMessage = "La fecha está fuera del rango permitido.";

    public static bool HasNextDay(DateOnly day) => day < DateOnly.MaxValue;
}

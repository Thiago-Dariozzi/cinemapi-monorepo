namespace Application.DTOs;

// Same rule as validatePassword in the front (ADR-0020). RegularExpression matches the whole value.
internal static class PasswordRules
{
    public const string CasePattern = @"^(?=.*\p{Ll})(?=.*\p{Lu}).*$";
    public const string CaseMessage = "La contraseña debe tener al menos una mayúscula y una minúscula.";
}

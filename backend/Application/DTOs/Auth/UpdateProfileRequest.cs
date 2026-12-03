using System.ComponentModel.DataAnnotations;

namespace Application.DTOs.Auth;

// Name only: the email identifies the account (and travels in the token) and staff manage the role.
public sealed record UpdateProfileRequest(
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [StringLength(100, ErrorMessage = "El nombre no puede superar los 100 caracteres.")]
    string Name);

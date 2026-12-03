const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 100;

export const validateRequired = (value, message) => (value.trim() === "" ? message : null);

export const validateMaxLength = (value, maxLength, message) => (value.trim().length > maxLength ? message : null);

export const validateEmail = (value) => {
    if (value.trim() === "") return "El email es obligatorio";
    return EMAIL_PATTERN.test(value.trim()) ? null : "El email no tiene un formato válido";
};

export const validatePassword = (value) => (value.length < MIN_PASSWORD_LENGTH || value.length > MAX_PASSWORD_LENGTH
    ? `La contraseña debe tener entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_LENGTH} caracteres`
    : null);

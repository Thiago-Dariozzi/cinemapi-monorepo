const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 100;
const LOWERCASE_PATTERN = /\p{Ll}/u;
const UPPERCASE_PATTERN = /\p{Lu}/u;

export const PASSWORD_HELP_TEXT = `Entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_LENGTH} caracteres, con al menos una mayúscula y una minúscula.`;

export const validateRequired = (value, message) => (value.trim() === "" ? message : null);

export const validateMaxLength = (value, maxLength, message) => (value.trim().length > maxLength ? message : null);

export const validateEmail = (value) => {
    if (value.trim() === "") return "El email es obligatorio";
    return EMAIL_PATTERN.test(value.trim()) ? null : "El email no tiene un formato válido";
};

export const validatePassword = (value) => {
    if (value.length < MIN_PASSWORD_LENGTH || value.length > MAX_PASSWORD_LENGTH) {
        return `La contraseña debe tener entre ${MIN_PASSWORD_LENGTH} y ${MAX_PASSWORD_LENGTH} caracteres`;
    }
    return LOWERCASE_PATTERN.test(value) && UPPERCASE_PATTERN.test(value)
        ? null
        : "La contraseña debe tener al menos una mayúscula y una minúscula";
};

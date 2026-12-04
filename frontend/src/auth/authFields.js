import { PASSWORD_HELP_TEXT, validateEmail, validatePassword, validateRequired } from "../helpers/validations";

const required = (message) => (value) => validateRequired(value, message);

const nameField = {
    key: "name",
    label: "Nombre",
    type: "text",
    placeholder: "Nombre y apellido",
    autoComplete: "name",
    validate: required("El nombre es obligatorio"),
};

export const loginFields = [
    { key: "email", label: "Email", type: "email", placeholder: "correo@ejemplo.com", autoComplete: "username", validate: validateEmail },
    { key: "password", label: "Contraseña", type: "password", autoComplete: "current-password", validate: required("La contraseña es obligatoria") },
];

export const registerFields = [
    nameField,
    { key: "email", label: "Email", type: "email", placeholder: "correo@ejemplo.com", autoComplete: "email", validate: validateEmail },
    {
        key: "password",
        label: "Contraseña",
        type: "password",
        autoComplete: "new-password",
        helpText: PASSWORD_HELP_TEXT,
        validate: validatePassword,
    },
    {
        key: "confirmPassword",
        label: "Repetir contraseña",
        type: "password",
        autoComplete: "new-password",
        validate: (value, form) => (value !== form.password ? "Las contraseñas no coinciden" : null),
    },
];

export const profileFields = [nameField];

export const changePasswordFields = [
    {
        key: "currentPassword",
        label: "Contraseña actual",
        type: "password",
        autoComplete: "current-password",
        validate: required("La contraseña actual es obligatoria"),
    },
    {
        key: "newPassword",
        label: "Contraseña nueva",
        type: "password",
        autoComplete: "new-password",
        helpText: PASSWORD_HELP_TEXT,
        validate: validatePassword,
    },
    {
        key: "confirmPassword",
        label: "Repetir contraseña nueva",
        type: "password",
        autoComplete: "new-password",
        validate: (value, form) => (value !== form.newPassword ? "Las contraseñas no coinciden" : null),
    },
];

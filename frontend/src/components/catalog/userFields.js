import {
    PASSWORD_HELP_TEXT,
    validateEmail,
    validateMaxLength,
    validatePassword,
    validateRequired,
} from "../../helpers/validations";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 150;

const nameField = {
    key: "name",
    label: "Nombre",
    type: "text",
    placeholder: "Nombre completo",
    group: "identity",
    validate: (value) => validateRequired(value, "El nombre es obligatorio")
        ?? validateMaxLength(value, MAX_NAME_LENGTH, `El nombre no puede superar los ${MAX_NAME_LENGTH} caracteres`),
};

const emailField = {
    key: "email",
    label: "Email",
    type: "email",
    placeholder: "correo@ejemplo.com",
    group: "identity",
    autoComplete: "off",
    validate: (value) => validateEmail(value)
        ?? validateMaxLength(value, MAX_EMAIL_LENGTH, `El email no puede superar los ${MAX_EMAIL_LENGTH} caracteres`),
};

const passwordField = {
    key: "password",
    label: "Contraseña inicial",
    type: "password",
    autoComplete: "new-password",
    helpText: PASSWORD_HELP_TEXT,
    validate: validatePassword,
};

export const createUserFields = [nameField, emailField, passwordField];

export const editUserFields = [nameField, emailField];

export const userConfirmDeleteMessage = (name) =>
    `¿Dar de baja a "${name}"? No va a poder entrar hasta que lo reactives.`;

export const userConfirmRestoreMessage = (name) =>
    `¿Reactivar a "${name}"? Va a poder volver a ingresar con su email y contraseña.`;

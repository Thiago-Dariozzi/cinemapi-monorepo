import {
    MIN_PASSWORD_LENGTH,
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
    placeholder: `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`,
    autoComplete: "new-password",
    validate: validatePassword,
};

export const createUserFields = [nameField, emailField, passwordField];

export const editUserFields = [nameField, emailField];

export const userConfirmDeleteMessage = "¿Dar de baja a este usuario? No va a poder entrar hasta que lo reactives.";

export const userConfirmRestoreMessage = "Va a poder volver a ingresar con su email y contraseña.";

export const renderUserView = ({ name, email, isActive }) => (
    <>
        <h2 className="entity-card__title">👤 {name}</h2>
        <div className="entity-card__detail">
            <span>{email}</span>
        </div>
        <div className={`status-pill ${isActive ? "status-pill--active" : "status-pill--inactive"}`}>
            {isActive ? "✅ Activo" : "❌ Dado de baja"}
        </div>
    </>
);

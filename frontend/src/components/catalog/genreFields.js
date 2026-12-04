import { validateMaxLength, validateRequired } from "../../helpers/validations";

const MAX_NAME_LENGTH = 50;

export const genreFields = [
    {
        key: "name",
        label: "Nombre",
        type: "text",
        placeholder: "Ej: Acción, Comedia...",
        validate: (value) => validateRequired(value, "El nombre es obligatorio")
            ?? validateMaxLength(value, MAX_NAME_LENGTH, `El nombre no puede superar los ${MAX_NAME_LENGTH} caracteres`),
    },
];

export const genreConfirmDeleteMessage = (name) => `¿Eliminar el género "${name}"?`;

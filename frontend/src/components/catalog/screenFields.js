import { validateMaxLength, validateRequired } from "../../helpers/validations";

const MAX_ROWS = 26;
const MAX_SEATS_PER_ROW = 40;
const MAX_NAME_LENGTH = 50;

const validateRange = (subject, max) => (rawValue) => {
    const value = Number(rawValue);
    return rawValue !== "" && Number.isInteger(value) && value >= 1 && value <= max
        ? null
        : `${subject} ser un número entero entre 1 y ${max}`;
};

export const screenFields = [
    {
        key: "name",
        label: "Nombre",
        type: "text",
        placeholder: "Ej: Sala 1, Sala IMAX...",
        validate: (value) => validateRequired(value, "El nombre es obligatorio")
            ?? validateMaxLength(value, MAX_NAME_LENGTH, `El nombre no puede superar los ${MAX_NAME_LENGTH} caracteres`),
    },
    {
        key: "rows",
        label: "Filas (A–Z)",
        type: "number",
        min: 1,
        step: 1,
        group: "layout",
        placeholder: "Cantidad de filas",
        validate: validateRange("La cantidad de filas debe", MAX_ROWS),
    },
    {
        key: "seatsPerRow",
        label: "Butacas por fila",
        type: "number",
        min: 1,
        step: 1,
        group: "layout",
        placeholder: "Butacas en cada fila",
        validate: validateRange("Las butacas por fila deben", MAX_SEATS_PER_ROW),
    },
];

export const screenConfirmDeleteMessage = (name) => `¿Eliminar la sala "${name}"?`;

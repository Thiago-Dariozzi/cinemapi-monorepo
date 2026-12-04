import { describe, expect, it } from "vitest";
import { screenFields } from "./screenFields";

const validate = (key, value) => screenFields.find((field) => field.key === key).validate(value);

describe("screenFields", () => {
    it.each([
        ["", "La cantidad de filas debe ser un número entero entre 1 y 26"],
        ["0", "La cantidad de filas debe ser un número entero entre 1 y 26"],
        ["27", "La cantidad de filas debe ser un número entero entre 1 y 26"],
        ["2.5", "La cantidad de filas debe ser un número entero entre 1 y 26"],
        ["1", null],
        ["26", null],
        [10, null],
    ])("rows(%j) → %j", (value, expected) => {
        expect(validate("rows", value)).toBe(expected);
    });

    it.each([
        ["", "Las butacas por fila deben ser un número entero entre 1 y 40"],
        ["41", "Las butacas por fila deben ser un número entero entre 1 y 40"],
        ["40", null],
    ])("seatsPerRow(%j) → %j", (value, expected) => {
        expect(validate("seatsPerRow", value)).toBe(expected);
    });
});

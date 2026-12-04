import { describe, expect, it } from "vitest";
import { feeFields } from "./feeFields";

const validate = (key, value) => feeFields.find((field) => field.key === key).validate(value);

describe("feeFields", () => {
    it.each([
        ["", "El porcentaje es obligatorio (ingresá un número)"],
        ["-1", "El porcentaje debe ser un número entre 0 y 100, con hasta 2 decimales"],
        ["100.5", "El porcentaje debe ser un número entre 0 y 100, con hasta 2 decimales"],
        ["10.123", "El porcentaje debe ser un número entre 0 y 100, con hasta 2 decimales"],
        ["0", null],
        ["12.5", null],
        [100, null],
    ])("percentage(%j) → %j", (value, expected) => {
        expect(validate("percentage", value)).toBe(expected);
    });

    it.each([
        ["", "El monto fijo es obligatorio (ingresá un número)"],
        ["1000000.01", "El monto fijo debe ser un número entre 0 y 1.000.000, con hasta 2 decimales"],
        ["1000000", null],
    ])("fixedAmount(%j) → %j", (value, expected) => {
        expect(validate("fixedAmount", value)).toBe(expected);
    });
});

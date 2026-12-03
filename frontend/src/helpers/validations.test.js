import { describe, expect, it } from "vitest";
import { validateEmail, validateMaxLength, validatePassword, validateRequired } from "./validations";

describe("validations", () => {
    it("validateRequired rechaza vacío o solo espacios y acepta texto", () => {
        expect(validateRequired("  ", "El nombre es obligatorio")).toBe("El nombre es obligatorio");
        expect(validateRequired("Ana", "El nombre es obligatorio")).toBeNull();
    });

    it("validateMaxLength cuenta sin los espacios de los costados", () => {
        expect(validateMaxLength("abcd", 3, "Muy largo")).toBe("Muy largo");
        expect(validateMaxLength(" abc ", 3, "Muy largo")).toBeNull();
    });

    it.each([
        ["", "El email es obligatorio"],
        ["no-es-un-email", "El email no tiene un formato válido"],
        ["ana@cine", "El email no tiene un formato válido"],
        [" ana@cine.com ", null],
    ])("validateEmail(%j) → %j", (value, expected) => {
        expect(validateEmail(value)).toBe(expected);
    });

    it.each([
        ["1234567", "La contraseña debe tener entre 8 y 100 caracteres"],
        ["12345678", null],
        ["a".repeat(100), null],
        ["a".repeat(101), "La contraseña debe tener entre 8 y 100 caracteres"],
    ])("validatePassword con %s caracteres", (value, expected) => {
        expect(validatePassword(value)).toBe(expected);
    });
});

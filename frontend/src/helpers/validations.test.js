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
        ["Clave12", "La contraseña debe tener entre 8 y 100 caracteres"],
        ["Clave123", null],
        [`A${"a".repeat(99)}`, null],
        [`A${"a".repeat(100)}`, "La contraseña debe tener entre 8 y 100 caracteres"],
    ])("validatePassword(%j) cuenta el largo", (value, expected) => {
        expect(validatePassword(value)).toBe(expected);
    });

    it.each([
        ["clave-12345", "La contraseña debe tener al menos una mayúscula y una minúscula"],
        ["CLAVE-12345", "La contraseña debe tener al menos una mayúscula y una minúscula"],
        ["12345678", "La contraseña debe tener al menos una mayúscula y una minúscula"],
        ["Clave-12345", null],
        ["ñandúÁrbol", null],
    ])("validatePassword(%j) pide mayúscula y minúscula", (value, expected) => {
        expect(validatePassword(value)).toBe(expected);
    });
});

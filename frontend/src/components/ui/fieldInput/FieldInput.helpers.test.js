import { describe, expect, it } from "vitest";
import { computeErrors, firstInvalidField, invalidFieldLabels } from "./FieldInput.helpers";

const fields = [
    { key: "name", label: "Nombre", validate: (value) => (value.trim() === "" ? "El nombre es obligatorio" : null) },
    { key: "capacity", label: "Capacidad", validate: (value, form) => (Number(value) > form.max ? "Supera el máximo" : null) },
    { key: "notes", label: "Notas" }
];

describe("FieldInput.helpers", () => {
    it("computeErrors valida cada campo con su validate y el formulario completo", () => {
        const errors = computeErrors(fields, { name: "", capacity: "200", max: 100, notes: "" });

        expect(errors).toEqual({ name: "El nombre es obligatorio", capacity: "Supera el máximo", notes: null });
    });

    it("invalidFieldLabels devuelve los labels de los campos con error", () => {
        const errors = { name: "El nombre es obligatorio", capacity: null, notes: null };

        expect(invalidFieldLabels(fields, errors)).toEqual(["Nombre"]);
    });

    it("firstInvalidField devuelve el primer campo con error, en el orden del formulario", () => {
        const fields = [{ key: "name" }, { key: "rows" }, { key: "seats" }];

        expect(firstInvalidField(fields, { name: null, rows: "Error", seats: "Error" })).toBe(fields[1]);
        expect(firstInvalidField(fields, { name: null, rows: null, seats: null })).toBeUndefined();
    });
});

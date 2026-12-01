import { describe, expect, it } from "vitest";
import { buildPayload, firstInvalidField, groupFields, rowClassName } from "./EntityForm.helpers";

describe("EntityForm.helpers", () => {
    it("buildPayload aplica coerce y saca los omitIfEmpty vacíos", () => {
        const fields = [
            { key: "name" },
            { key: "price", coerce: Number },
            { key: "imageUrl", omitIfEmpty: true }
        ];

        expect(buildPayload(fields, { name: "Up", price: "5000", imageUrl: "" })).toEqual({ name: "Up", price: 5000 });
    });

    it("groupFields junta los campos seguidos del mismo grupo en una fila con la key del primero", () => {
        const fields = [
            { key: "name" },
            { key: "rows", group: "layout" },
            { key: "seats", group: "layout" },
            { key: "isActive" }
        ];

        expect(groupFields(fields)).toEqual([
            { key: "name", group: null, fields: [fields[0]] },
            { key: "rows", group: "layout", fields: [fields[1], fields[2]] },
            { key: "isActive", group: null, fields: [fields[3]] }
        ]);
    });

    it("rowClassName da más margen a los campos grandes y ninguno al checkbox", () => {
        expect(rowClassName({ fields: [{ type: "text" }] })).toBe("mb-3");
        expect(rowClassName({ fields: [{ type: "text", size: "lg" }] })).toBe("mb-4");
        expect(rowClassName({ fields: [{ type: "checkbox" }] })).toBeUndefined();
    });

    it("firstInvalidField devuelve el primer campo con error, en el orden del formulario", () => {
        const fields = [{ key: "name" }, { key: "rows" }, { key: "seats" }];

        expect(firstInvalidField(fields, { name: null, rows: "Error", seats: "Error" })).toBe(fields[1]);
        expect(firstInvalidField(fields, { name: null, rows: null, seats: null })).toBeUndefined();
    });
});

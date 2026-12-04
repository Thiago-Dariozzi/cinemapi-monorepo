import { describe, expect, it } from "vitest";
import { movieConfirmDeleteMessage, movieFields } from "./movieFields";

const validate = (key, value) => movieFields.find((field) => field.key === key).validate(value);

describe("movieFields", () => {
    it("pide la fecha de estreno", () => {
        expect(validate("releaseDate", "")).toBe("La fecha de estreno es obligatoria");
        expect(validate("releaseDate", "0001-01-01")).toBe("Ingresá una fecha de estreno válida");
        expect(validate("releaseDate", "2026-03-15")).toBeNull();
    });

    it("acepta la URL vacía o con http/https", () => {
        expect(validate("imageUrl", "")).toBeNull();
        expect(validate("imageUrl", "https://example.com/poster.jpg")).toBeNull();
        expect(validate("imageUrl", "hola")).toBe("La URL tiene que empezar con http:// o https://");
        expect(validate("imageUrl", "www.example.com/poster.jpg")).toBe("La URL tiene que empezar con http:// o https://");
    });

    it("pide la duración entre 1 y 1000 minutos, también si está vacía", () => {
        expect(validate("durationMinutes", "")).toBe("La duración debe ser un número entero entre 1 y 1000");
        expect(validate("durationMinutes", "120")).toBeNull();
    });

    it("acepta el precio sugerido vacío o mayor a 0", () => {
        expect(validate("suggestedPrice", "")).toBeNull();
        expect(validate("suggestedPrice", "5000")).toBeNull();
        expect(validate("suggestedPrice", "0")).toBe("El precio sugerido debe ser mayor a 0 y no superar 1.000.000");
        expect(validate("suggestedPrice", "-1")).toBe("El precio sugerido debe ser mayor a 0 y no superar 1.000.000");
    });

    it("la confirmación de borrado nombra la película", () => {
        expect(movieConfirmDeleteMessage("Matrix")).toBe("¿Eliminar la película \"Matrix\"?");
    });
});

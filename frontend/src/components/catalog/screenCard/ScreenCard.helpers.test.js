import { describe, expect, it } from "vitest";
import { screenLayoutLabel } from "./ScreenCard.helpers";

describe("screenLayoutLabel", () => {
    it("muestra filas, butacas y lugares en plural", () => {
        expect(screenLayoutLabel(10, 12)).toBe("10 filas × 12 butacas (120 lugares)");
    });

    it("usa el singular cuando hay uno", () => {
        expect(screenLayoutLabel(1, 1)).toBe("1 fila × 1 butaca (1 lugar)");
    });
});

import { describe, expect, it } from "vitest";
import { feeDescription } from "./FeeCard.helpers";

describe("feeDescription", () => {
    it("muestra el porcentaje y el monto fijo en pesos", () => {
        expect(feeDescription(10, 150)).toMatch(/^10 % del subtotal \+ \$\s?150,00 por compra$/);
    });

    it("acepta los valores como texto, como quedan después de editar", () => {
        expect(feeDescription("7.5", "0")).toMatch(/^7,5 % del subtotal \+ \$\s?0,00 por compra$/);
    });
});

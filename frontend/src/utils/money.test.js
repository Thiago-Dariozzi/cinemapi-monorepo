import { describe, expect, it } from "vitest";
import { calculatePurchaseTotals, formatMoney } from "./money";

const normalizeSpaces = (text) => text.replace(/\s/g, " ");

describe("formatMoney", () => {
    it("usa pesos con punto de miles y coma decimal", () => {
        expect(normalizeSpaces(formatMoney(1234.5))).toBe("$ 1.234,50");
    });

    it("sin valor muestra $ 0,00", () => {
        expect(normalizeSpaces(formatMoney(null))).toBe("$ 0,00");
    });
});

describe("calculatePurchaseTotals", () => {
    it("suma el porcentaje y el monto fijo del cargo, redondeado a centavos", () => {
        expect(calculatePurchaseTotals(1000.55, 3, { percentage: 10, fixedAmount: 50 })).toEqual({
            subtotal: 3001.65,
            feeAmount: 350.17,
            total: 3351.82,
        });
    });

    it("sin butacas o sin cargo no cobra cargo", () => {
        expect(calculatePurchaseTotals(1000, 0, { percentage: 10, fixedAmount: 50 })).toEqual({ subtotal: 0, feeAmount: 0, total: 0 });
        expect(calculatePurchaseTotals(1000, 2, null)).toEqual({ subtotal: 2000, feeAmount: 0, total: 2000 });
    });
});

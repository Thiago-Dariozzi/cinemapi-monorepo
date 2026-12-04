import { describe, expect, it } from "vitest";
import { formatMoney } from "../../../utils/money";
import { describeSeats, feeDescription } from "./PurchaseSummary.helpers";

describe("feeDescription", () => {
    it("sin cargo vigente usa el nombre genérico", () => {
        expect(feeDescription(null)).toBe("Cargo por servicio");
    });

    it("muestra el porcentaje con coma decimal y el monto fijo", () => {
        expect(feeDescription({ name: "Servicio", percentage: 7.5, fixedAmount: 100 })).toBe(`Servicio (7,5 % + ${formatMoney(100)} fijo)`);
    });

    it("sin porcentaje ni monto fijo muestra solo el nombre", () => {
        expect(feeDescription({ name: "Gratis", percentage: 0, fixedAmount: 0 })).toBe("Gratis");
    });
});

describe("describeSeats", () => {
    it("sin butacas pide elegirlas, y con una o varias las nombra", () => {
        expect(describeSeats([])).toBe("Elegí tus butacas en el mapa.");
        expect(describeSeats([{ row: 3, number: 7 }])).toBe("1 butaca: C7");
        expect(describeSeats([{ row: 1, number: 1 }, { row: 1, number: 2 }])).toBe("2 butacas: A1, A2");
    });
});

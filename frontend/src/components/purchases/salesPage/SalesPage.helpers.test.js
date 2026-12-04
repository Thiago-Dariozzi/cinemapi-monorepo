import { describe, expect, it } from "vitest";
import { formatMoney } from "../../../utils/money";
import { describeSales } from "./SalesPage.helpers";

const purchase = (status, total, ticketCount) => ({
    status,
    total,
    tickets: Array.from({ length: ticketCount }, (_, index) => ({ id: `t${index}` })),
});

describe("describeSales", () => {
    it("cuenta todas las compras pero suma entradas y recaudación solo de las confirmadas", () => {
        const purchases = [purchase("Confirmed", 1000, 2), purchase("Cancelled", 500, 1), purchase("Confirmed", 300, 1)];

        expect(describeSales(purchases)).toBe(`3 compras · 3 entradas vendidas · Recaudado: ${formatMoney(1300)}`);
    });

    it("usa el singular con una compra y una entrada", () => {
        expect(describeSales([purchase("Confirmed", 100, 1)])).toBe(`1 compra · 1 entrada vendida · Recaudado: ${formatMoney(100)}`);
    });
});

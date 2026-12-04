import { describe, expect, it } from "vitest";
import { defaultRange, rangePresets } from "./SalesReport.helpers";

describe("rangePresets", () => {
    it("arma hoy, los últimos 7 días, este mes y el mes anterior en días locales", () => {
        expect(rangePresets(new Date(2026, 11, 4, 23, 30))).toEqual([
            { label: "Hoy", from: "2026-12-04", to: "2026-12-04" },
            { label: "Últimos 7 días", from: "2026-11-28", to: "2026-12-04" },
            { label: "Este mes", from: "2026-12-01", to: "2026-12-04" },
            { label: "Mes anterior", from: "2026-11-01", to: "2026-11-30" },
        ]);
    });

    it("en enero el mes anterior es diciembre del año pasado", () => {
        const previousMonth = rangePresets(new Date(2027, 0, 3)).at(-1);
        expect(previousMonth).toEqual({ label: "Mes anterior", from: "2026-12-01", to: "2026-12-31" });
    });
});

describe("defaultRange", () => {
    it("arranca en este mes, solo con las fechas", () => {
        expect(defaultRange(rangePresets(new Date(2026, 11, 4)))).toEqual({ from: "2026-12-01", to: "2026-12-04" });
    });
});

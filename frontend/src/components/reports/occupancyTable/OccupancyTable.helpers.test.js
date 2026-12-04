import { describe, expect, it } from "vitest";
import { formatPercentage, occupancyVariant } from "./OccupancyTable.helpers";

describe("occupancyVariant", () => {
    it("verde desde 80 %, amarillo desde 30 % y rojo por debajo", () => {
        expect(occupancyVariant(80)).toBe("success");
        expect(occupancyVariant(120)).toBe("success");
        expect(occupancyVariant(79.9)).toBe("warning");
        expect(occupancyVariant(30)).toBe("warning");
        expect(occupancyVariant(29.9)).toBe("danger");
    });
});

describe("formatPercentage", () => {
    it("usa coma decimal y como mucho un decimal", () => {
        expect(formatPercentage(12.345)).toBe("12,3 %");
        expect(formatPercentage(50)).toBe("50 %");
    });
});

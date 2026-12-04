import { describe, expect, it } from "vitest";
import { splitPurchases } from "./MyPurchases.helpers";

describe("splitPurchases", () => {
    const now = new Date(2030, 11, 10, 12, 0);
    const purchases = [
        { id: "later", startTime: "2030-12-20T21:00:00" },
        { id: "sooner", startTime: "2030-12-11T18:00:00" },
        { id: "past", startTime: "2030-12-01T18:00:00" },
    ];

    it("separa las próximas de las pasadas y deja primero la próxima más cercana", () => {
        const { upcoming, past } = splitPurchases(purchases, now);

        expect(upcoming.map((purchase) => purchase.id)).toEqual(["sooner", "later"]);
        expect(past.map((purchase) => purchase.id)).toEqual(["past"]);
    });

    it("una función que empieza justo ahora ya cuenta como pasada", () => {
        const { upcoming, past } = splitPurchases([{ id: "now", startTime: "2030-12-10T12:00:00" }], now);

        expect(upcoming).toEqual([]);
        expect(past.map((purchase) => purchase.id)).toEqual(["now"]);
    });
});

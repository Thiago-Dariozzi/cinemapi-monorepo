import { describe, expect, it } from "vitest";
import { compareSeats, rowLetter, seatKey, seatLabel } from "./seats";

describe("seats", () => {
    it("la fila 1 es la A y la 26 la Z", () => {
        expect(rowLetter(1)).toBe("A");
        expect(rowLetter(26)).toBe("Z");
    });

    it("arma la etiqueta y la clave de una butaca", () => {
        expect(seatLabel({ row: 3, number: 12 })).toBe("C12");
        expect(seatKey({ row: 3, number: 12 })).toBe("3-12");
    });

    it("ordena por fila y después por número", () => {
        const seats = [{ row: 2, number: 1 }, { row: 1, number: 10 }, { row: 1, number: 2 }];
        expect([...seats].sort(compareSeats)).toEqual([{ row: 1, number: 2 }, { row: 1, number: 10 }, { row: 2, number: 1 }]);
    });
});

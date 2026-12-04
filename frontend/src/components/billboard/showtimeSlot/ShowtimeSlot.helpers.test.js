import { describe, expect, it } from "vitest";
import { seatsLabel } from "./ShowtimeSlot.helpers";

describe("seatsLabel", () => {
    it("sin butacas libres está agotada", () => {
        expect(seatsLabel({ availableSeats: 0, totalSeats: 100 })).toEqual({ text: "Agotada", variant: "danger" });
    });

    it("con el 10 % o menos avisa que son las últimas", () => {
        expect(seatsLabel({ availableSeats: 10, totalSeats: 100 })).toEqual({ text: "¡Últimas 10!", variant: "warning" });
        expect(seatsLabel({ availableSeats: 11, totalSeats: 100 })).toEqual({ text: "11 libres", variant: "success" });
    });

    it("en una sala chica la última butaca también avisa", () => {
        expect(seatsLabel({ availableSeats: 1, totalSeats: 5 })).toEqual({ text: "¡Últimas 1!", variant: "warning" });
        expect(seatsLabel({ availableSeats: 2, totalSeats: 5 })).toEqual({ text: "2 libres", variant: "success" });
    });
});

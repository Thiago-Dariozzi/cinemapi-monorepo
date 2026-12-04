import { describe, expect, it } from "vitest";
import {
    addDays,
    dayChipLabel,
    formatDuration,
    formatLongDate,
    formatReleaseDate,
    formatShowtime,
    nextDateKeys,
    startOfDay,
    toDateKey,
    toLocalIsoString,
} from "./dates";

describe("claves de día y fechas locales", () => {
    it("toDateKey usa el día local con ceros a la izquierda", () => {
        expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
    });

    it("toLocalIsoString arma la fecha y hora local sin zona horaria", () => {
        expect(toLocalIsoString(new Date(2026, 11, 4, 9, 5, 30))).toBe("2026-12-04T09:05:00");
    });

    it("startOfDay y addDays trabajan en días locales, también al cambiar de mes y de año", () => {
        expect(startOfDay(new Date(2026, 11, 4, 18, 30))).toEqual(new Date(2026, 11, 4));
        expect(toDateKey(addDays(new Date(2026, 11, 30, 22, 0), 3))).toBe("2027-01-02");
        expect(toDateKey(addDays(new Date(2026, 2, 1), -1))).toBe("2026-02-28");
    });

    it("nextDateKeys devuelve los próximos días desde el que se le pasa", () => {
        expect(nextDateKeys(3, new Date(2026, 11, 31, 20, 0))).toEqual(["2026-12-31", "2027-01-01", "2027-01-02"]);
    });
});

describe("textos de fechas", () => {
    const today = new Date(2026, 11, 4, 10, 0);

    it("dayChipLabel dice Hoy y Mañana, y si no el día de la semana", () => {
        expect(dayChipLabel("2026-12-04", today).name).toBe("Hoy");
        expect(dayChipLabel("2026-12-05", today).name).toBe("Mañana");
        expect(dayChipLabel("2026-12-07", today)).toEqual({ name: "lun", date: "7 dic" });
    });

    it("formatLongDate y formatReleaseDate escriben la fecha completa en español", () => {
        expect(formatLongDate("2026-12-04")).toBe("viernes, 4 de diciembre");
        expect(formatReleaseDate("1999-03-31T00:00:00")).toBe("31 de marzo de 1999");
    });

    it("formatShowtime junta el día y la hora", () => {
        expect(formatShowtime("2026-12-20T21:00:00")).toMatch(/^dom, 20 dic · /);
    });

    it("formatDuration muestra horas y minutos solo cuando hacen falta", () => {
        expect(formatDuration(45)).toBe("45 min");
        expect(formatDuration(120)).toBe("2 h");
        expect(formatDuration(135)).toBe("2 h 15 min");
    });
});

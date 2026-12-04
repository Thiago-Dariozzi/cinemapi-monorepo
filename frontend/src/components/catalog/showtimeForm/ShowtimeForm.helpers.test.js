import { describe, expect, it } from "vitest";
import {
    buildOccupiedRanges,
    buildPendingRange,
    describeOccupancy,
    findConflict,
    validateShowtime,
} from "./ShowtimeForm.helpers";
import { toLocalIsoString } from "../../../utils/dates";

const today = new Date(2030, 11, 20);
const movies = [{ id: "m1", title: "Matrix", durationMinutes: 120 }];
const occupied = [{ id: "f1", movieId: "m1", screenId: "s1", startTime: "2030-12-20T18:00:00", price: 5000 }];

describe("ShowtimeForm.helpers", () => {
    it("validateShowtime pide sala, fecha desde hoy, hora y precio entre 0 y 1.000.000", () => {
        expect(validateShowtime({ screenId: "", date: null, time: null, price: "" }, today)).toEqual({
            screenId: "Elegí una sala",
            date: "Elegí una fecha",
            time: "Elegí la hora de inicio",
            price: "El precio es obligatorio",
        });
        expect(validateShowtime({ screenId: "s1", date: new Date(2030, 11, 19), time: today, price: "-1" }, today)).toMatchObject({
            date: "No se puede elegir una fecha anterior a hoy",
            price: "El precio debe estar entre 0 y 1.000.000",
        });
        expect(validateShowtime({ screenId: "s1", date: today, time: today, price: "0" }, today)).toEqual({
            screenId: null, date: null, time: null, price: null,
        });
    });

    it("una función ocupa la sala la duración más 15 minutos de limpieza", () => {
        const [range] = buildOccupiedRanges(occupied, movies);

        expect(range.title).toBe("Matrix");
        expect(toLocalIsoString(range.end)).toBe("2030-12-20T20:15:00");
    });

    it.each([
        [20, 0, true],
        [20, 15, false],
        [15, 45, false],
        [15, 46, true],
    ])("una función de 120 minutos a las %i:%i choca: %s", (hours, minutes, conflicts) => {
        const pending = buildPendingRange(today, new Date(2030, 0, 1, hours, minutes), 120);

        expect(findConflict(pending, buildOccupiedRanges(occupied, movies)) !== null).toBe(conflicts);
    });

    it("describeOccupancy avisa la superposición, la sala libre y el error sin emoji", () => {
        const occupiedRanges = buildOccupiedRanges(occupied, movies);

        expect(describeOccupancy({ isLoading: false, error: null, hasTime: true, conflict: occupiedRanges[0], occupiedRanges }))
            .toMatchObject({ variant: "danger", message: expect.stringContaining("Se superpone con \"Matrix\"") });
        expect(describeOccupancy({ isLoading: false, error: null, hasTime: true, conflict: null, occupiedRanges: [] }))
            .toEqual({ variant: "success", message: "Sala libre ese día." });
        expect(describeOccupancy({ isLoading: false, error: "Error al obtener la ocupación.", hasTime: false, conflict: null, occupiedRanges: [] }))
            .toEqual({
                variant: "warning",
                message: "Error al obtener la ocupación. No se puede verificar si la sala está libre; el servidor lo valida al guardar.",
            });
    });
});

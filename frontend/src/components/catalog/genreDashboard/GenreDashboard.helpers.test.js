import { describe, expect, it } from "vitest";
import { countMoviesByGenre } from "./GenreDashboard.helpers";

describe("countMoviesByGenre", () => {
    it("cuenta las películas de cada género", () => {
        const movies = [{ genreId: "g1" }, { genreId: "g2" }, { genreId: "g1" }];

        expect(countMoviesByGenre(movies)).toEqual({ g1: 2, g2: 1 });
    });

    it("sin películas devuelve un objeto vacío", () => {
        expect(countMoviesByGenre([])).toEqual({});
    });
});

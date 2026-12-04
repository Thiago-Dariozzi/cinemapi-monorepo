import { describe, expect, it } from "vitest";
import { formatMoney } from "../../../utils/money";
import { genreNameOf, suggestedPriceLabel, toDateInputValue } from "./MovieCard.helpers";

describe("MovieCard.helpers", () => {
    it("toDateInputValue deja solo la fecha", () => {
        expect(toDateInputValue("2026-03-15T00:00:00")).toBe("2026-03-15");
        expect(toDateInputValue(null)).toBe("");
    });

    it("genreNameOf busca el género o dice que no tiene", () => {
        const genres = [{ id: "g1", name: "Drama" }];
        expect(genreNameOf(genres, "g1")).toBe("Drama");
        expect(genreNameOf(genres, "g2")).toBe("Sin género");
    });

    it("suggestedPriceLabel usa formatMoney y no muestra nada sin precio", () => {
        expect(suggestedPriceLabel(1500)).toBe(`Precio sugerido: ${formatMoney(1500)}`);
        expect(suggestedPriceLabel("1500.5")).toBe(`Precio sugerido: ${formatMoney(1500.5)}`);
        expect(suggestedPriceLabel(null)).toBeNull();
        expect(suggestedPriceLabel("")).toBeNull();
    });
});

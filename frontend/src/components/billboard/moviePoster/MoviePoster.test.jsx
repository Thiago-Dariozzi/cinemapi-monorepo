import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MoviePoster from "./MoviePoster";

describe("MoviePoster", () => {
    it("muestra el afiche con su texto alternativo", () => {
        render(<MoviePoster src="https://img.test/matrix.jpg" title="Matrix" />);

        expect(screen.getByRole("img", { name: "Afiche de Matrix" })).toHaveAttribute("src", "https://img.test/matrix.jpg");
    });

    it("sin imagen muestra el título en lugar del afiche, sin emoji", () => {
        render(<MoviePoster src="" title="Matrix" />);

        const fallback = screen.getByRole("img", { name: "Afiche de Matrix" });
        expect(fallback.tagName).toBe("DIV");
        expect(fallback).toHaveTextContent(/^Matrix$/);
    });

    it("si la imagen no carga muestra el título, y vuelve a intentar con otra URL", () => {
        const { rerender } = render(<MoviePoster src="https://img.test/rota.jpg" title="Matrix" />);

        fireEvent.error(screen.getByRole("img", { name: "Afiche de Matrix" }));
        expect(screen.getByRole("img", { name: "Afiche de Matrix" }).tagName).toBe("DIV");

        rerender(<MoviePoster src="https://img.test/nueva.jpg" title="Matrix" />);
        expect(screen.getByRole("img", { name: "Afiche de Matrix" })).toHaveAttribute("src", "https://img.test/nueva.jpg");
    });

    it("decorativo no se anuncia, porque el título ya está al lado", () => {
        render(<MoviePoster src="" title="Matrix" decorative />);

        expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
});

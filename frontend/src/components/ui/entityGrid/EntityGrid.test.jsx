import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EntityGrid from "./EntityGrid";

const genres = [
    { id: "1", name: "Drama" },
    { id: "2", name: "Terror" },
];

describe("EntityGrid", () => {
    it("muestra cada item dentro de una columna de la fila", () => {
        const { container } = render(<EntityGrid items={genres} renderItem={(genre) => <p>{genre.name}</p>} />);

        const row = container.querySelector(".row");
        expect(row).toHaveClass("row-cols-1", "row-cols-md-2", "row-cols-xl-3");
        expect(row.querySelectorAll(":scope > .col")).toHaveLength(2);
        expect(screen.getByText("Drama").closest(".col")).toBeInTheDocument();
        expect(screen.getByText("Terror")).toBeInTheDocument();
    });

    it("con una lista vacía no muestra columnas", () => {
        const { container } = render(<EntityGrid items={[]} renderItem={(genre) => <p>{genre.name}</p>} />);

        expect(container.querySelectorAll(".col")).toHaveLength(0);
    });
});

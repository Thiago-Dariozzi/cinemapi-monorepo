import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
    it("muestra el título y lo que recibe como children", () => {
        render(
            <EmptyState title="No hay películas con esos filtros.">
                <button type="button">Ver toda la cartelera</button>
            </EmptyState>
        );

        expect(screen.getByText("No hay películas con esos filtros.")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Ver toda la cartelera" })).toBeInTheDocument();
    });
});

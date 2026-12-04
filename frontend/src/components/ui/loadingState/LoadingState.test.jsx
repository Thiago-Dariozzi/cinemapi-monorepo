import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LoadingState from "./LoadingState";

describe("LoadingState", () => {
    it("muestra el mensaje con un spinner y avisa que está cargando", () => {
        render(<LoadingState message="Cargando la cartelera..." />);

        const status = screen.getByRole("status");
        expect(status).toHaveTextContent("Cargando la cartelera...");
        expect(status.querySelector(".spinner-border")).toBeInTheDocument();
    });
});

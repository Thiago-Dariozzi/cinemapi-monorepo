import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ErrorState from "./ErrorState";

describe("ErrorState", () => {
    it("muestra el error y reintenta al apretar el botón", async () => {
        const onRetry = vi.fn();
        render(<ErrorState message="No se pudo cargar la cartelera." onRetry={onRetry} />);

        expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cargar la cartelera.");
        await userEvent.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(onRetry).toHaveBeenCalledOnce();
    });

    it("sin onRetry no muestra el botón", () => {
        render(<ErrorState message="No se pudo cargar la película." />);

        expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cargar la película.");
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
});

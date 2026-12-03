import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { describe, expect, it, vi } from "vitest";
import PurchaseCard from "./PurchaseCard";

const purchase = {
    id: "p1",
    movieTitle: "Matrix",
    startTime: "2026-12-20T20:00:00",
    screenName: "Sala 1",
    tickets: [{ id: "t1", row: 1, number: 5, price: 10 }],
    userName: "Cliente Demo",
    userEmail: "cliente@cinemapi.com",
    createdAt: "2026-12-03T10:00:00",
    subtotal: 10,
    feeAmount: 1,
    total: 11,
    status: "Confirmed",
    cancelledAt: null,
    canCancel: true,
};

const renderCard = (props = {}) => render(
    <>
        <PurchaseCard purchase={purchase} onCancel={vi.fn()} {...props} />
        <ToastContainer />
    </>
);

describe("PurchaseCard", () => {
    it("muestra el estado en un Badge y las butacas", () => {
        renderCard();

        expect(screen.getByText("Confirmada")).toHaveClass("badge");
        expect(screen.getByText("A5")).toBeInTheDocument();
        expect(screen.queryByText(/Cliente Demo/)).not.toBeInTheDocument();
    });

    it("pide confirmación con un modal antes de cancelar y no usa window.confirm", async () => {
        const user = userEvent.setup();
        const onCancel = vi.fn().mockResolvedValue();
        const confirmSpy = vi.spyOn(window, "confirm");
        renderCard({ onCancel });

        await user.click(screen.getByRole("button", { name: "Cancelar compra" }));

        expect(screen.getByText("¿Desea cancelar la compra?")).toBeInTheDocument();
        expect(onCancel).not.toHaveBeenCalled();

        await user.click(screen.getByRole("button", { name: "Sí, deseo cancelarla" }));

        expect(onCancel).toHaveBeenCalledWith("p1");
        expect(confirmSpy).not.toHaveBeenCalled();
        confirmSpy.mockRestore();
    });

    it("al volver desde el modal no cancela", async () => {
        const user = userEvent.setup();
        const onCancel = vi.fn();
        renderCard({ onCancel });

        await user.click(screen.getByRole("button", { name: "Cancelar compra" }));
        await user.click(screen.getByRole("button", { name: "Volver" }));

        expect(onCancel).not.toHaveBeenCalled();
    });

    it("si la cancelación falla muestra el error en un toast", async () => {
        const user = userEvent.setup();
        const onCancel = vi.fn().mockRejectedValue(new Error("Ya no se puede cancelar esta compra."));
        renderCard({ onCancel });

        await user.click(screen.getByRole("button", { name: "Cancelar compra" }));
        await user.click(screen.getByRole("button", { name: "Sí, deseo cancelarla" }));

        expect(await screen.findByText("Ya no se puede cancelar esta compra.")).toBeInTheDocument();
    });

    it("sin poder cancelar muestra el aviso en lugar del botón", () => {
        renderCard({ purchase: { ...purchase, canCancel: false }, cancelHint: "Faltan 2 horas o menos." });

        expect(screen.queryByRole("button", { name: "Cancelar compra" })).not.toBeInTheDocument();
        expect(screen.getByText("Faltan 2 horas o menos.")).toBeInTheDocument();
    });

    it("una compra cancelada muestra su Badge y la fecha, y el staff ve al cliente", () => {
        renderCard({ purchase: { ...purchase, status: "Cancelled", canCancel: false, cancelledAt: "2026-12-04T09:00:00" }, showCustomer: true });

        expect(screen.getByText("Cancelada")).toHaveClass("badge");
        expect(screen.getByText(/Cancelada el/)).toBeInTheDocument();
        expect(screen.getByText(/Cliente Demo · cliente@cinemapi.com/)).toBeInTheDocument();
    });
});

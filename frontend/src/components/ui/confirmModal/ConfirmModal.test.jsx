import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ConfirmModal from "./ConfirmModal";

const renderModal = (props = {}) => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(<ConfirmModal show onConfirm={onConfirm} onCancel={onCancel} {...props} />);
    return { onConfirm, onCancel };
};

describe("ConfirmModal", () => {
    it("muestra el título y los botones por defecto", () => {
        renderModal({ message: "Se va a eliminar el género Terror" });

        expect(screen.getByText("¿Desea eliminarlo?")).toBeInTheDocument();
        expect(screen.getByText("Se va a eliminar el género Terror")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Cancelar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Sí, deseo eliminarlo" })).toBeInTheDocument();
    });

    it("usa los textos que recibe por props", () => {
        renderModal({ title: "¿Cancelar la compra?", confirmLabel: "Sí, cancelar", cancelLabel: "Volver" });

        expect(screen.getByText("¿Cancelar la compra?")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Sí, cancelar" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Volver" })).toBeInTheDocument();
    });

    it("confirmar llama a onConfirm", async () => {
        const user = userEvent.setup();
        const { onConfirm, onCancel } = renderModal();

        await user.click(screen.getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(onCancel).not.toHaveBeenCalled();
    });

    it("cancelar llama a onCancel", async () => {
        const user = userEvent.setup();
        const { onConfirm, onCancel } = renderModal();

        await user.click(screen.getByRole("button", { name: "Cancelar" }));

        expect(onCancel).toHaveBeenCalledTimes(1);
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it("cerrar con Escape llama a onCancel", async () => {
        const user = userEvent.setup();
        const { onCancel } = renderModal();

        await user.keyboard("{Escape}");

        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("mientras procesa deshabilita los botones y no se cierra", async () => {
        const user = userEvent.setup();
        const { onCancel } = renderModal({ isProcessing: true });

        expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Sí, deseo eliminarlo" })).toBeDisabled();

        await user.keyboard("{Escape}");

        expect(onCancel).not.toHaveBeenCalled();
    });

    it("no muestra nada si show es false", () => {
        render(<ConfirmModal show={false} onConfirm={vi.fn()} onCancel={vi.fn()} />);

        expect(screen.queryByText("¿Desea eliminarlo?")).not.toBeInTheDocument();
    });
});

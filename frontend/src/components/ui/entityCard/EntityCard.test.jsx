import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { describe, expect, it, vi } from "vitest";
import EntityCard from "./EntityCard";

const fields = [
    { key: "name", label: "Nombre", type: "text", validate: (value) => (value.trim() === "" ? "El nombre es obligatorio" : null) },
    { key: "rows", label: "Filas", type: "number", validate: (value) => (String(value).trim() === "" ? "Las filas son obligatorias" : null) }
];

const renderView = ({ name, rows }) => <h2>{name} ({rows} filas)</h2>;

const renderCard = (props = {}) => render(
    <>
        <EntityCard
            id="s1"
            values={{ name: "Sala 1", rows: "10" }}
            fields={fields}
            renderView={renderView}
            confirmDeleteMessage="¿Estás seguro de eliminar esta sala?"
            {...props} />
        <ToastContainer />
    </>
);

describe("EntityCard", () => {
    it("muestra la vista y solo los botones de las acciones que recibe", () => {
        renderCard({ onEdit: vi.fn() });

        expect(screen.getByRole("heading", { name: "Sala 1 (10 filas)" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Eliminar" })).not.toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Reactivar" })).not.toBeInTheDocument();
    });

    it("edita y guarda con el payload completo", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn().mockResolvedValue();
        renderCard({ onEdit, payloadExtra: { isActive: true } });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        await user.clear(screen.getByLabelText("Nombre"));
        await user.type(screen.getByLabelText("Nombre"), "Sala VIP");
        await user.click(screen.getByRole("button", { name: "Guardar" }));

        expect(onEdit).toHaveBeenCalledWith("s1", { name: "Sala VIP", rows: "10", isActive: true, id: "s1" });
        expect(await screen.findByRole("button", { name: "Editar" })).toBeInTheDocument();
    });

    it("al guardar con errores no llama a onEdit y enfoca el primer campo inválido", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn();
        renderCard({ onEdit });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        await user.clear(screen.getByLabelText("Filas"));
        await user.clear(screen.getByLabelText("Nombre"));
        await user.click(screen.getByRole("button", { name: "Guardar" }));

        expect(onEdit).not.toHaveBeenCalled();
        expect(screen.getByText("El nombre es obligatorio")).toBeInTheDocument();
        expect(screen.getByText("Las filas son obligatorias")).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveFocus();
    });

    it("si guardar falla avisa con un toast y sigue editando", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn().mockRejectedValue(new Error("Ya existe una sala con ese nombre"));
        renderCard({ onEdit });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        await user.click(screen.getByRole("button", { name: "Guardar" }));

        expect(await screen.findByText("Ya existe una sala con ese nombre")).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveValue("Sala 1");
    });

    it("cancelar la edición vuelve a la vista sin guardar", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn();
        renderCard({ onEdit });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        await user.type(screen.getByLabelText("Nombre"), " cambiada");
        await user.click(screen.getByRole("button", { name: "Cancelar" }));

        expect(onEdit).not.toHaveBeenCalled();
        expect(screen.getByRole("heading", { name: "Sala 1 (10 filas)" })).toBeInTheDocument();
    });

    it("eliminar pide confirmación con el ConfirmModal y recién ahí llama a onDelete", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn().mockResolvedValue();
        renderCard({ onDelete });

        await user.click(screen.getByRole("button", { name: "Eliminar" }));

        expect(screen.getByText("¿Desea eliminarlo?")).toBeInTheDocument();
        expect(screen.getByText("¿Estás seguro de eliminar esta sala?")).toBeInTheDocument();
        expect(onDelete).not.toHaveBeenCalled();

        await user.click(screen.getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(onDelete).toHaveBeenCalledWith("s1");
    });

    it("cancelar el modal no elimina", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        renderCard({ onDelete });

        await user.click(screen.getByRole("button", { name: "Eliminar" }));
        await user.click(screen.getByRole("button", { name: "Cancelar" }));

        expect(onDelete).not.toHaveBeenCalled();
        await waitFor(() => expect(screen.queryByText("¿Desea eliminarlo?")).not.toBeInTheDocument());
    });

    it("si eliminar falla avisa con un toast", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn().mockRejectedValue(new Error("La sala tiene funciones programadas"));
        renderCard({ onDelete });

        await user.click(screen.getByRole("button", { name: "Eliminar" }));
        await user.click(screen.getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(await screen.findByText("La sala tiene funciones programadas")).toBeInTheDocument();
    });

    it("reactivar también pide confirmación, con sus propios textos", async () => {
        const user = userEvent.setup();
        const onRestore = vi.fn().mockResolvedValue();
        renderCard({ onRestore, restoreConfirmMessage: "Va a poder volver a ingresar." });

        await user.click(screen.getByRole("button", { name: "Reactivar" }));

        expect(screen.getByText("¿Desea reactivarlo?")).toBeInTheDocument();
        expect(screen.getByText("Va a poder volver a ingresar.")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Sí, reactivar" }));

        expect(onRestore).toHaveBeenCalledWith("s1");
    });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { describe, expect, it, vi } from "vitest";
import EntityForm from "./EntityForm";

const required = (message) => (value) => (String(value).trim() === "" ? message : null);

const fields = [
    { key: "name", label: "Nombre", type: "text", validate: required("El nombre es obligatorio") },
    { key: "rows", label: "Filas", type: "number", group: "layout", coerce: Number, validate: required("Las filas son obligatorias") },
    { key: "seats", label: "Butacas por fila", type: "number", group: "layout", coerce: Number, validate: required("Las butacas son obligatorias") },
    { key: "notes", label: "Notas", type: "text", omitIfEmpty: true }
];

const initialValues = { name: "", rows: "", seats: "", notes: "" };

const renderForm = (props = {}) => render(
    <>
        <EntityForm title="Nueva sala" submitLabel="Guardar sala" fields={fields} initialValues={initialValues} onSubmit={vi.fn()} {...props} />
        <ToastContainer />
    </>
);

describe("EntityForm", () => {
    it("con plain no arma su propia Card, para usarlo dentro de otra", () => {
        const { container } = renderForm({ plain: true });

        expect(screen.getByRole("heading", { name: "Nueva sala" })).toBeInTheDocument();
        expect(container.querySelector(".card")).toBeNull();
    });

    it("muestra el título y los campos con su label", () => {
        renderForm();

        expect(screen.getByRole("heading", { name: "Nueva sala" })).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
        expect(screen.getByLabelText("Filas")).toBeInTheDocument();
        expect(screen.getByLabelText("Butacas por fila")).toBeInTheDocument();
    });

    it("al enviar con errores no llama a onSubmit, muestra los errores y enfoca el primer campo inválido", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();
        renderForm({ onSubmit });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(onSubmit).not.toHaveBeenCalled();
        expect(screen.getByText("Las filas son obligatorias")).toBeInTheDocument();
        expect(screen.getByText("Las butacas son obligatorias")).toBeInTheDocument();
        expect(screen.getByLabelText("Filas")).toHaveFocus();
    });

    it("envía el payload con coerce, sin los campos omitIfEmpty vacíos, y limpia el formulario", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn().mockResolvedValue();
        renderForm({ onSubmit });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.type(screen.getByLabelText("Filas"), "10");
        await user.type(screen.getByLabelText("Butacas por fila"), "12");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(onSubmit).toHaveBeenCalledWith({ name: "Sala 1", rows: 10, seats: 12 });
        expect(screen.getByLabelText("Nombre")).toHaveValue("");
    });

    it("con resetOnSuccess en false conserva los valores después de guardar", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn().mockResolvedValue();
        renderForm({ onSubmit, resetOnSuccess: false });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.type(screen.getByLabelText("Filas"), "10");
        await user.type(screen.getByLabelText("Butacas por fila"), "12");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(onSubmit).toHaveBeenCalled();
        expect(screen.getByLabelText("Nombre")).toHaveValue("Sala 1");
    });

    it("si el envío falla avisa con un toast y no limpia el formulario", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn().mockRejectedValue(new Error("Ya existe una sala con ese nombre"));
        renderForm({ onSubmit });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.type(screen.getByLabelText("Filas"), "10");
        await user.type(screen.getByLabelText("Butacas por fila"), "12");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(await screen.findByText("Ya existe una sala con ese nombre")).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveValue("Sala 1");
        expect(screen.getByRole("button", { name: "Guardar sala" })).toBeEnabled();
    });

    it("mientras envía deshabilita el botón y muestra submittingLabel", async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn(() => new Promise(() => {}));
        renderForm({ onSubmit, submittingLabel: "Guardando..." });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.type(screen.getByLabelText("Filas"), "10");
        await user.type(screen.getByLabelText("Butacas por fila"), "12");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(screen.getByRole("button", { name: "Guardando..." })).toBeDisabled();
    });

    it("con showMissingFields no avisa nada antes de que el usuario toque el formulario", () => {
        renderForm({ showMissingFields: true });

        expect(screen.queryByText(/Para guardar falta/)).not.toBeInTheDocument();
    });

    it("con showMissingFields nombra el campo que el usuario dejó vacío al salir", async () => {
        const user = userEvent.setup();
        renderForm({ showMissingFields: true });

        await user.click(screen.getByLabelText("Nombre"));
        await user.tab();

        expect(screen.getByText("Para guardar falta completar o corregir: Nombre")).toBeInTheDocument();
    });

    it("con showMissingFields lista todos los campos que faltan al intentar guardar", async () => {
        const user = userEvent.setup();
        renderForm({ showMissingFields: true });

        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(screen.getByText("Para guardar falta completar o corregir: Nombre, Filas, Butacas por fila")).toBeInTheDocument();
    });

    it("con showMissingFields no vuelve a avisar después de guardar bien y limpiar el formulario", async () => {
        const user = userEvent.setup();
        renderForm({ showMissingFields: true, onSubmit: vi.fn().mockResolvedValue(undefined) });

        await user.type(screen.getByLabelText("Nombre"), "Sala 1");
        await user.type(screen.getByLabelText("Filas"), "10");
        await user.type(screen.getByLabelText("Butacas por fila"), "12");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(screen.getByLabelText("Nombre")).toHaveValue("");
        expect(screen.queryByText(/Para guardar falta/)).not.toBeInTheDocument();
    });
});

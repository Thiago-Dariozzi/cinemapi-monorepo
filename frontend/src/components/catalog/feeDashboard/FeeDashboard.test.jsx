import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import FeeDashboard from "./FeeDashboard";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const servicio = { id: "f1", name: "Servicio", percentage: 10, fixedAmount: 0, isCurrent: true, isActive: true };
const promo = { id: "f2", name: "Promo", percentage: 5, fixedAmount: 100, isCurrent: false, isActive: true };

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(options) : json({ title: "Not Found", status: 404 }, 404));
});

const cardOf = async (name) => (await screen.findByRole("heading", { name })).closest(".card");

const renderDashboard = () => render(
    <>
        <FeeDashboard />
        <ToastContainer />
    </>,
);

describe("FeeDashboard", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra cada cargo con su detalle y cuál es el vigente", async () => {
        mockApi({ "GET /fee": () => json([servicio, promo]) });
        renderDashboard();

        expect(screen.getByRole("heading", { level: 1, name: "Cargos" })).toBeInTheDocument();
        expect(within(await cardOf("Servicio")).getByText("Vigente")).toBeInTheDocument();
        expect(within(await cardOf("Promo")).getByText("No vigente")).toBeInTheDocument();
        expect(screen.queryByText(/No hay ningún cargo vigente/)).not.toBeInTheDocument();
    });

    it("avisa cuando ningún cargo está vigente", async () => {
        mockApi({ "GET /fee": () => json([promo]) });
        renderDashboard();

        expect(await screen.findByText(/No hay ningún cargo vigente/)).toBeInTheDocument();
    });

    it("sin cargos muestra el estado vacío y no el aviso", async () => {
        mockApi({ "GET /fee": () => json([]) });
        renderDashboard();

        expect(await screen.findByText("Todavía no hay cargos.")).toBeInTheDocument();
        expect(screen.queryByText(/No hay ningún cargo vigente/)).not.toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlos", async () => {
        const user = userEvent.setup();
        let feesResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ "GET /fee": () => feesResponse() });
        renderDashboard();

        expect(await screen.findByText("No se pudieron cargar los cargos.")).toBeInTheDocument();

        feesResponse = () => json([servicio]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { name: "Servicio" })).toBeInTheDocument();
    });

    it("al crear uno vigente recarga la lista y el anterior deja de serlo", async () => {
        const user = userEvent.setup();
        let fees = [servicio];
        const nuevo = { id: "f3", name: "Nuevo", percentage: 8, fixedAmount: 0, isCurrent: true, isActive: true };
        const fetchSpy = mockApi({
            "GET /fee": () => json(fees),
            "POST /fee": () => {
                fees = [{ ...servicio, isCurrent: false }, nuevo];
                return json(nuevo, 201);
            },
        });
        renderDashboard();
        await screen.findByRole("heading", { name: "Servicio" });

        await user.type(screen.getByLabelText("Nombre"), "Nuevo");
        await user.type(screen.getByLabelText("Porcentaje (%)"), "8");
        await user.type(screen.getByLabelText("Monto fijo por compra ($)"), "0");
        await user.click(screen.getByLabelText(/Vigente/));
        await user.click(screen.getByRole("button", { name: "Guardar cargo" }));

        expect(await screen.findByText("Cargo creado correctamente")).toBeInTheDocument();
        expect(await within(await cardOf("Servicio")).findByText("No vigente")).toBeInTheDocument();
        expect(within(await cardOf("Nuevo")).getByText("Vigente")).toBeInTheDocument();
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({ name: "Nuevo", percentage: 8, fixedAmount: 0, isCurrent: true });
    });

    it("pide confirmación antes de eliminar, con el nombre del cargo", async () => {
        const user = userEvent.setup();
        let fees = [servicio, promo];
        mockApi({
            "GET /fee": () => json(fees),
            "DELETE /fee/f2": () => {
                fees = [servicio];
                return new Response(null, { status: 204 });
            },
        });
        renderDashboard();

        await user.click(within(await cardOf("Promo")).getByRole("button", { name: "Eliminar" }));
        const dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Eliminar el cargo \"Promo\"? Si es el vigente, las compras nuevas quedan sin cargo.");
        await user.click(within(dialog).getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(await screen.findByText("Cargo eliminado")).toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Promo" })).not.toBeInTheDocument();
    });
});

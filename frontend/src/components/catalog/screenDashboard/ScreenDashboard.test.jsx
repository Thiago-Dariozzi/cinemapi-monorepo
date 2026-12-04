import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import ScreenDashboard from "./ScreenDashboard";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const problem = (status, detail) => new Response(JSON.stringify({ title: "Error", status, detail }), {
    status,
    headers: { "Content-Type": "application/problem+json" },
});

const sala1 = { id: "s1", name: "Sala 1", rows: 10, seatsPerRow: 12, capacity: 120, isActive: true };
const sala2 = { id: "s2", name: "Sala 2", rows: 5, seatsPerRow: 8, capacity: 40, isActive: true };

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(options) : json({ title: "Not Found", status: 404 }, 404));
});

const renderDashboard = () => render(
    <>
        <ScreenDashboard />
        <ToastContainer />
    </>,
);

describe("ScreenDashboard", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra cada sala con su distribución, sin emoji ni estado", async () => {
        mockApi({ "GET /screen": () => json([sala1, sala2]) });
        renderDashboard();

        expect(screen.getByRole("heading", { level: 1, name: "Salas" })).toBeInTheDocument();
        expect(await screen.findByText("10 filas × 12 butacas (120 lugares)")).toBeInTheDocument();
        expect(screen.getByText("5 filas × 8 butacas (40 lugares)")).toBeInTheDocument();
        expect(screen.queryByText(/Activa/)).not.toBeInTheDocument();
    });

    it("sin salas muestra el estado vacío", async () => {
        mockApi({ "GET /screen": () => json([]) });
        renderDashboard();

        expect(await screen.findByText("Todavía no hay salas.")).toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlas", async () => {
        const user = userEvent.setup();
        let screensResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ "GET /screen": () => screensResponse() });
        renderDashboard();

        expect(await screen.findByText("No se pudieron cargar las salas.")).toBeInTheDocument();

        screensResponse = () => json([sala1]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { name: "Sala 1" })).toBeInTheDocument();
    });

    it("el alta arranca vacía, valida filas y butacas y crea la sala con números", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /screen": () => json([]),
            "POST /screen": () => json({ id: "s3", name: "Sala IMAX", rows: 12, seatsPerRow: 20, capacity: 240, isActive: true }, 201),
        });
        renderDashboard();
        await screen.findByText("Todavía no hay salas.");

        expect(screen.getByLabelText("Filas (A–Z)")).toHaveValue(null);
        await user.type(screen.getByLabelText("Nombre"), "Sala IMAX");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));
        expect(screen.getByText("La cantidad de filas debe ser un número entero entre 1 y 26")).toBeInTheDocument();
        expect(fetchSpy.mock.calls.some(([, options]) => options?.method === "POST")).toBe(false);

        await user.type(screen.getByLabelText("Filas (A–Z)"), "12");
        await user.type(screen.getByLabelText("Butacas por fila"), "20");
        await user.click(screen.getByRole("button", { name: "Guardar sala" }));

        expect(await screen.findByText("Sala creada correctamente")).toBeInTheDocument();
        expect(screen.getByText("12 filas × 20 butacas (240 lugares)")).toBeInTheDocument();
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({ name: "Sala IMAX", rows: 12, seatsPerRow: 20 });
    });

    it("pide confirmación para eliminar y, si la sala tiene funciones, deja la card y muestra el motivo", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /screen": () => json([sala1]),
            "DELETE /screen/s1": () => problem(409, "La sala tiene funciones programadas."),
        });
        renderDashboard();
        const card = (await screen.findByRole("heading", { name: "Sala 1" })).closest(".card");

        await user.click(within(card).getByRole("button", { name: "Eliminar" }));
        const dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Eliminar la sala \"Sala 1\"?");
        await user.click(within(dialog).getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(await screen.findByText("La sala tiene funciones programadas.")).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Sala 1" })).toBeInTheDocument();
    });
});

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import SalesPage from "./SalesPage";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const purchase = (overrides = {}) => ({
    id: "p1",
    movieTitle: "Matrix",
    startTime: "2030-12-20T21:00:00",
    screenName: "Sala 1",
    tickets: [{ id: "t1", row: 1, number: 5, price: 1000 }],
    userName: "Cliente Demo",
    userEmail: "cliente@cinemapi.com",
    createdAt: "2030-12-03T10:00:00",
    subtotal: 1000,
    feeAmount: 100,
    total: 1100,
    status: "Confirmed",
    cancelledAt: null,
    canCancel: true,
    ...overrides,
});

const movies = [{ id: "m1", title: "Matrix" }, { id: "m2", title: "Alien" }];
const showtimes = [{ id: "f1", movieId: "m1", screenId: "s1", startTime: "2030-12-20T21:00:00", price: 1000 }];

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const { pathname, search } = new URL(url);
    const handler = handlers[`${options.method ?? "GET"} ${pathname}`];
    return Promise.resolve(handler ? handler(new URLSearchParams(search)) : json({ title: "Not Found", status: 404 }, 404));
});

const purchaseQueries = (fetchSpy) => fetchSpy.mock.calls
    .map(([url]) => new URL(url))
    .filter((url) => url.pathname === "/purchase")
    .map((url) => url.search);

const renderSales = () => render(
    <>
        <SalesPage />
        <ToastContainer />
    </>,
);

describe("SalesPage", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra el título sin emoji, el resumen y las ventas con el cliente", async () => {
        mockApi({
            "GET /movie": () => json(movies),
            "GET /purchase": () => json([purchase(), purchase({ id: "p2", status: "Cancelled", canCancel: false })]),
        });
        renderSales();

        expect(screen.getByRole("heading", { level: 1, name: "Ventas" })).toBeInTheDocument();
        expect(await screen.findByText(/2 compras · 1 entrada vendida/)).toBeInTheDocument();
        expect(screen.getAllByText(/Cliente Demo/)).toHaveLength(2);
        expect(document.body.textContent).not.toMatch(/💰/u);
    });

    it("cada filtro vuelve a pedir las ventas, y cambiar de película limpia la función", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /movie": () => json(movies),
            "GET /showtime/movie/m1": () => json(showtimes),
            "GET /purchase": () => json([purchase()]),
        });
        renderSales();

        const filters = screen.getByRole("search", { name: "Filtrar ventas" });
        const showtimeSelect = within(filters).getByLabelText("Función");
        expect(showtimeSelect).toBeDisabled();

        await user.selectOptions(await within(filters).findByLabelText("Película"), "m1");
        await within(showtimeSelect).findByRole("option", { name: /20 dic/ });
        await user.selectOptions(showtimeSelect, "f1");
        await user.selectOptions(within(filters).getByLabelText("Estado"), "Cancelled");
        await user.selectOptions(within(filters).getByLabelText("Película"), "");

        await screen.findByText(/1 compra/);
        expect(showtimeSelect).toBeDisabled();
        expect(showtimeSelect).toHaveValue("");
        expect(purchaseQueries(fetchSpy)).toEqual([
            "",
            "?movieId=m1",
            "?movieId=m1&showtimeId=f1",
            "?movieId=m1&showtimeId=f1&status=Cancelled",
            "?status=Cancelled",
        ]);
    });

    it("sin ventas para los filtros lo dice, y Limpiar filtros vuelve a pedir todas", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /movie": () => json(movies),
            "GET /purchase": (params) => json(params.get("status") ? [] : [purchase()]),
        });
        renderSales();

        await screen.findByText(/1 compra/);
        await user.selectOptions(screen.getByLabelText("Estado"), "Cancelled");
        expect(await screen.findByText("No hay ventas con esos filtros.")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Limpiar filtros" }));
        expect(await screen.findByText(/1 compra/)).toBeInTheDocument();
        expect(screen.getByLabelText("Estado")).toHaveValue("");
    });

    it("si las ventas no cargan muestra el error y Reintentar las vuelve a pedir", async () => {
        const user = userEvent.setup();
        let response = () => json({ title: "Error", status: 500, detail: "Se cayó la base." }, 500);
        mockApi({
            "GET /movie": () => json(movies),
            "GET /purchase": () => response(),
        });
        renderSales();

        expect(await screen.findByText("Se cayó la base.")).toBeInTheDocument();
        response = () => json([purchase()]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByText(/1 compra/)).toBeInTheDocument();
    });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import PurchasePage from "./PurchasePage";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const problem = (status, detail) => new Response(JSON.stringify({ title: "Error", status, detail }), {
    status,
    headers: { "Content-Type": "application/problem+json" },
});

const seatMap = (overrides = {}) => ({
    showtimeId: "f1",
    movieId: "m1",
    movieTitle: "Matrix",
    screenId: "s1",
    screenName: "Sala 1",
    startTime: "2030-12-20T21:00:00",
    price: 1000,
    rows: 2,
    seatsPerRow: 3,
    isOnSale: true,
    takenSeats: [{ row: 1, number: 2 }],
    ...overrides,
});

const fee = { id: "c1", name: "Servicio", percentage: 10, fixedAmount: 0, isCurrent: true };

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(options) : json({ title: "Not Found", status: 404 }, 404));
});

const renderPurchase = () => render(
    <MemoryRouter initialEntries={["/panel/funciones/f1/comprar"]}>
        <Routes>
            <Route path="/panel/funciones/:showtimeId/comprar" element={<PurchasePage />} />
            <Route path="/panel/mis-entradas" element={<p>Mis entradas</p>} />
        </Routes>
        <ToastContainer />
    </MemoryRouter>,
);

const seat = (name) => screen.getByRole("button", { name });

describe("PurchasePage", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra la función sin emoji, suma el cargo y confirma las butacas elegidas", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /showtime/f1/seats": () => json(seatMap()),
            "GET /fee/current": () => json(fee),
            "POST /purchase": () => json({ id: "p1" }, 201),
        });
        renderPurchase();

        expect(await screen.findByRole("heading", { level: 1, name: "Matrix" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Volver a las funciones" })).toHaveAttribute("href", "/cartelera/m1");
        expect(seat("Fila A, butaca 2 (ocupada)")).toBeDisabled();
        await user.click(seat("Fila B, butaca 3"));
        await user.click(seat("Fila A, butaca 1"));

        expect(screen.getByText("2 butacas: A1, B3")).toBeInTheDocument();
        expect(await screen.findByText("Servicio (10 %)")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Confirmar compra" }));

        expect(await screen.findByText("Mis entradas")).toBeInTheDocument();
        expect(await screen.findByText(/Compra confirmada/)).toBeInTheDocument();
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({ showtimeId: "f1", seats: [{ row: 1, number: 1 }, { row: 2, number: 3 }] });
        expect(document.body.textContent).not.toMatch(/🎟️|←/u);
    });

    it("si alguien compró la butaca antes (409) avisa en un toast y recarga el mapa", async () => {
        const user = userEvent.setup();
        let taken = [{ row: 1, number: 2 }];
        const fetchSpy = mockApi({
            "GET /showtime/f1/seats": () => json(seatMap({ takenSeats: taken })),
            "GET /fee/current": () => json(fee),
            "POST /purchase": () => {
                taken = [...taken, { row: 1, number: 1 }];
                return problem(409, "Alguna de las butacas elegidas se acaba de vender. Actualizá el mapa y elegí otras.");
            },
        });
        renderPurchase();

        await user.click(await screen.findByRole("button", { name: "Fila A, butaca 1" }));
        await user.click(screen.getByRole("button", { name: "Confirmar compra" }));

        expect(await screen.findByText(/se acaba de vender/)).toBeInTheDocument();
        expect(await screen.findByRole("button", { name: "Fila A, butaca 1 (ocupada)" })).toBeDisabled();
        expect(screen.getByText("Elegí tus butacas en el mapa.")).toBeInTheDocument();
        expect(fetchSpy.mock.calls.filter(([url]) => new URL(url).pathname === "/showtime/f1/seats")).toHaveLength(2);
    });

    it("otro error al confirmar sale en un toast y conserva las butacas elegidas", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /showtime/f1/seats": () => json(seatMap()),
            "GET /fee/current": () => json(fee),
            "POST /purchase": () => problem(400, "La función ya empezó: no se pueden comprar entradas."),
        });
        renderPurchase();

        await user.click(await screen.findByRole("button", { name: "Fila B, butaca 1" }));
        await user.click(screen.getByRole("button", { name: "Confirmar compra" }));

        expect(await screen.findByText("La función ya empezó: no se pueden comprar entradas.")).toBeInTheDocument();
        expect(screen.getByText("1 butaca: B1")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Confirmar compra" })).toBeEnabled();
    });

    it("una función que ya no está a la venta lo avisa y no deja elegir ni confirmar", async () => {
        mockApi({
            "GET /showtime/f1/seats": () => json(seatMap({ isOnSale: false })),
            "GET /fee/current": () => json(fee),
        });
        renderPurchase();

        expect(await screen.findByText("Esta función ya no está a la venta.")).toBeInTheDocument();
        expect(seat("Fila A, butaca 1")).toBeDisabled();
        expect(screen.getByRole("button", { name: "Confirmar compra" })).toBeDisabled();
    });

    it("sin el cargo vigente avisa, pero deja comprar", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /showtime/f1/seats": () => json(seatMap()),
            "GET /fee/current": () => json({ title: "Error", status: 500 }, 500),
        });
        renderPurchase();

        expect(await screen.findByText(/El total final se calcula al confirmar/)).toBeInTheDocument();
        await user.click(seat("Fila A, butaca 1"));
        expect(screen.getByRole("button", { name: "Confirmar compra" })).toBeEnabled();
    });

    it("si el mapa no carga muestra el error y Reintentar lo vuelve a pedir", async () => {
        const user = userEvent.setup();
        let response = () => json({ title: "Error", status: 500 }, 500);
        mockApi({
            "GET /showtime/f1/seats": () => response(),
            "GET /fee/current": () => json(fee),
        });
        renderPurchase();

        await screen.findByRole("button", { name: "Reintentar" });
        response = () => json(seatMap());
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { level: 1, name: "Matrix" })).toBeInTheDocument();
    });
});

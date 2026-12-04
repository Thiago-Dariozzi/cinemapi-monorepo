import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import MyPurchases from "./MyPurchases";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const purchase = (overrides = {}) => ({
    id: "p1",
    movieTitle: "Matrix",
    startTime: "2099-12-20T21:00:00",
    screenName: "Sala 1",
    tickets: [{ id: "t1", row: 1, number: 5, price: 1000 }],
    createdAt: "2030-12-03T10:00:00",
    subtotal: 1000,
    feeAmount: 100,
    total: 1100,
    status: "Confirmed",
    cancelledAt: null,
    canCancel: true,
    ...overrides,
});

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const { pathname } = new URL(url);
    const handler = handlers[`${options.method ?? "GET"} ${pathname}`];
    return Promise.resolve(handler ? handler() : json({ title: "Not Found", status: 404 }, 404));
});

const renderPurchases = () => render(
    <MemoryRouter>
        <MyPurchases />
        <ToastContainer />
    </MemoryRouter>,
);

describe("MyPurchases", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra el título sin emoji y separa las próximas de las pasadas", async () => {
        mockApi({
            "GET /purchase/mine": () => json([
                purchase(),
                purchase({ id: "p2", movieTitle: "Alien", startTime: "2001-01-10T18:00:00", canCancel: false }),
            ]),
        });
        renderPurchases();

        expect(await screen.findByRole("heading", { name: "Matrix" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 1, name: "Mis entradas" })).toBeInTheDocument();
        expect(document.body.textContent).not.toMatch(/🎟️/u);

        const headings = screen.getAllByRole("heading").map((heading) => heading.textContent);
        expect(headings.indexOf("Matrix")).toBeLessThan(headings.indexOf("Pasadas"));
        expect(headings.indexOf("Alien")).toBeGreaterThan(headings.indexOf("Pasadas"));
    });

    it("sin compras muestra los dos vacíos con el link a la cartelera", async () => {
        mockApi({ "GET /purchase/mine": () => json([]) });
        renderPurchases();

        expect(await screen.findByText("No tenés entradas para funciones próximas.")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ver la cartelera" })).toHaveAttribute("href", "/cartelera");
        expect(screen.getByText("Todavía no fuiste a ninguna función.")).toBeInTheDocument();
    });

    it("si fallan las compras ofrece reintentar", async () => {
        const fetchSpy = mockApi({ "GET /purchase/mine": () => json({ title: "Error", status: 500 }, 500) });
        renderPurchases();

        expect(await screen.findByText("Error al obtener tus compras")).toBeInTheDocument();

        fetchSpy.mockImplementation(() => Promise.resolve(json([purchase()])));
        await userEvent.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { name: "Matrix" })).toBeInTheDocument();
    });
});

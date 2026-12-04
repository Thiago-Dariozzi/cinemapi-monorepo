import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import MovieDashboard from "./MovieDashboard";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const matrix = {
    id: "m1", title: "Matrix", synopsis: "", durationMinutes: 136, genreId: "g1",
    imageUrl: null, releaseDate: "1999-03-30T00:00:00", suggestedPrice: null, isShowing: true,
};
const up = {
    id: "m2", title: "Up", synopsis: "", durationMinutes: 96, genreId: "g1",
    imageUrl: null, releaseDate: "2009-05-29T00:00:00", suggestedPrice: 5000, isShowing: false,
};

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const { pathname } = new URL(url);
    const key = `${options.method ?? "GET"} ${pathname.startsWith("/showtime/movie/") ? "/showtime/movie/:id" : pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(options) : json({ title: "Not Found", status: 404 }, 404));
});

const countRequests = (fetchSpy, path) => fetchSpy.mock.calls
    .filter(([url, options]) => (options?.method ?? "GET") === "GET" && new URL(url).pathname.startsWith(path))
    .length;

const renderDashboard = () => render(
    <>
        <MovieDashboard />
        <ToastContainer />
    </>,
);

describe("MovieDashboard", () => {
    afterEach(() => vi.restoreAllMocks());

    it("pide películas, géneros y salas una sola vez, y una vez las funciones de cada película", async () => {
        const fetchSpy = mockApi({
            "GET /movie": () => json([matrix, up]),
            "GET /genre": () => json([{ id: "g1", name: "Ciencia ficción" }]),
            "GET /screen": () => json([{ id: "s1", name: "Sala 1" }]),
            "GET /showtime/movie/:id": () => json([]),
        });
        renderDashboard();

        expect(screen.getByRole("heading", { level: 1, name: "Películas" })).toBeInTheDocument();
        expect(await screen.findByRole("heading", { name: "Matrix" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Up" })).toBeInTheDocument();
        expect(await screen.findAllByText("Ciencia ficción", { selector: "span" })).toHaveLength(2);
        expect(await screen.findAllByRole("button", { name: /Ver funciones \(0\)/ })).toHaveLength(2);

        expect(countRequests(fetchSpy, "/movie")).toBe(1);
        expect(countRequests(fetchSpy, "/genre")).toBe(1);
        expect(countRequests(fetchSpy, "/screen")).toBe(1);
        expect(countRequests(fetchSpy, "/showtime/movie/")).toBe(2);
    });

    it("sin películas muestra el estado vacío", async () => {
        mockApi({
            "GET /movie": () => json([]),
            "GET /genre": () => json([]),
            "GET /screen": () => json([]),
        });
        renderDashboard();

        expect(await screen.findByText("Todavía no hay películas.")).toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlas", async () => {
        const user = userEvent.setup();
        let moviesResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({
            "GET /movie": () => moviesResponse(),
            "GET /genre": () => json([]),
            "GET /screen": () => json([]),
            "GET /showtime/movie/:id": () => json([]),
        });
        renderDashboard();

        expect(await screen.findByText("No se pudieron cargar las películas.")).toBeInTheDocument();

        moviesResponse = () => json([matrix]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { name: "Matrix" })).toBeInTheDocument();
    });
});

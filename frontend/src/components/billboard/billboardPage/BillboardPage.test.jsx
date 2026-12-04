import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { nextDateKeys } from "../../../utils/dates";
import BillboardPage from "./BillboardPage";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const genres = [{ id: "g1", name: "Drama" }, { id: "g2", name: "Comedia" }];
const matrix = { id: "m1", title: "Matrix", genreId: "g1", durationMinutes: 136, imageUrl: null };

const mockApi = ({ movies = () => json([matrix]), genreList = () => json(genres) } = {}) =>
    vi.spyOn(globalThis, "fetch").mockImplementation((url) => {
        const { pathname } = new URL(url);
        if (pathname === "/movie/active") return Promise.resolve(movies(new URL(url)));
        if (pathname === "/genre") return Promise.resolve(genreList());
        return Promise.resolve(json({ title: "Not Found", status: 404 }, 404));
    });

const movieQueries = (fetchSpy) => fetchSpy.mock.calls
    .map(([url]) => new URL(url))
    .filter((url) => url.pathname === "/movie/active")
    .map((url) => url.search);

const renderBillboard = (path) => render(
    <MemoryRouter initialEntries={[path]}>
        <BillboardPage />
    </MemoryRouter>,
);

describe("BillboardPage", () => {
    afterEach(() => vi.restoreAllMocks());

    it("pide la cartelera con el género de la URL tal cual, sin validarlo en el front", async () => {
        const fetchSpy = mockApi({ movies: () => json([]) });

        renderBillboard("/cartelera?genero=no-es-un-id");

        expect(await screen.findByText("No hay películas con esos filtros.")).toBeInTheDocument();
        expect(movieQueries(fetchSpy)).toContain("?genreId=no-es-un-id");
    });

    it("muestra cada película en una card con su género y duración, que lleva a la ficha con el día elegido", async () => {
        const [, tomorrow] = nextDateKeys(2, new Date());
        const fetchSpy = mockApi();

        renderBillboard(`/cartelera?fecha=${tomorrow}`);

        const card = await screen.findByRole("link", { name: /Matrix/ });
        expect(card).toHaveAttribute("href", `/cartelera/m1?dia=${tomorrow}`);
        expect(await within(card).findByText("Drama")).toBeInTheDocument();
        expect(within(card).getByRole("heading", { name: "Matrix" })).toBeInTheDocument();
        expect(movieQueries(fetchSpy)).toContain(`?date=${tomorrow}`);
        expect(within(screen.getByRole("group", { name: "Día" })).getAllByRole("button", { pressed: true })).toHaveLength(1);
    });

    it("ignora un día que no está entre los próximos 7", async () => {
        const fetchSpy = mockApi();

        renderBillboard("/cartelera?fecha=2000-01-01");

        await screen.findByRole("link", { name: /Matrix/ });
        expect(movieQueries(fetchSpy)).toEqual([""]);
        expect(within(screen.getByRole("group", { name: "Día" })).getByRole("button", { name: "Todos" })).toHaveAttribute("aria-pressed", "true");
    });

    it("elegir un género lo marca y vuelve a pedir la cartelera filtrada", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi();
        renderBillboard("/cartelera");
        const genreGroup = screen.getByRole("group", { name: "Género" });

        await user.click(await within(genreGroup).findByRole("button", { name: "Drama" }));

        expect(within(genreGroup).getByRole("button", { name: "Drama" })).toHaveAttribute("aria-pressed", "true");
        expect(within(genreGroup).getByRole("button", { name: "Todos" })).toHaveAttribute("aria-pressed", "false");
        await screen.findByRole("link", { name: /Matrix/ });
        expect(movieQueries(fetchSpy)).toContain("?genreId=g1");
    });

    it("sin resultados con filtros ofrece volver a toda la cartelera", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({ movies: (url) => json(url.search ? [] : [matrix]) });
        renderBillboard("/cartelera?genero=g2");

        await user.click(await screen.findByRole("button", { name: "Ver toda la cartelera" }));

        expect(await screen.findByRole("link", { name: /Matrix/ })).toBeInTheDocument();
        expect(movieQueries(fetchSpy)).toContain("");
    });

    it("si fallan los géneros avisa y sigue mostrando la cartelera", async () => {
        mockApi({ genreList: () => json({ title: "Error", status: 500 }, 500) });

        renderBillboard("/cartelera");

        expect(await screen.findByText(/Podés seguir viendo la cartelera sin filtrar por género/)).toBeInTheDocument();
        expect(await screen.findByRole("link", { name: /Matrix/ })).toBeInTheDocument();
    });

    it("si falla la cartelera muestra el error y Reintentar la vuelve a pedir", async () => {
        const user = userEvent.setup();
        let moviesResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ movies: () => moviesResponse() });
        renderBillboard("/cartelera");

        await screen.findByRole("button", { name: "Reintentar" });
        moviesResponse = () => json([matrix]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("link", { name: /Matrix/ })).toBeInTheDocument();
    });
});

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import GenreDashboard from "./GenreDashboard";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const drama = { id: "g1", name: "Drama", isActive: true };
const terror = { id: "g2", name: "Terror", isActive: true };
const movies = [
    { id: "m1", title: "Uno", genreId: "g1" },
    { id: "m2", title: "Dos", genreId: "g1" },
    { id: "m3", title: "Tres", genreId: "g2" },
];

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(options) : json({ title: "Not Found", status: 404 }, 404));
});

const renderDashboard = () => render(
    <>
        <GenreDashboard />
        <ToastContainer />
    </>,
);

describe("GenreDashboard", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra cada género con su cantidad de películas y el título sin emoji", async () => {
        mockApi({ "GET /genre": () => json([drama, terror]), "GET /movie": () => json(movies) });
        renderDashboard();

        expect(screen.getByRole("heading", { level: 1, name: "Géneros" })).toBeInTheDocument();
        expect(await screen.findByRole("heading", { name: "Drama" })).toBeInTheDocument();
        expect(await screen.findByText("2 películas")).toBeInTheDocument();
        expect(screen.getByText("1 película")).toBeInTheDocument();
    });

    it("muestra la carga mientras espera los géneros", () => {
        vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => {}));
        renderDashboard();

        expect(screen.getByRole("status")).toHaveTextContent("Cargando géneros...");
    });

    it("sin géneros muestra el estado vacío", async () => {
        mockApi({ "GET /genre": () => json([]), "GET /movie": () => json([]) });
        renderDashboard();

        expect(await screen.findByText("Todavía no hay géneros.")).toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlos", async () => {
        const user = userEvent.setup();
        let genresResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ "GET /genre": () => genresResponse(), "GET /movie": () => json([]) });
        renderDashboard();

        expect(await screen.findByText("No se pudieron cargar los géneros.")).toBeInTheDocument();

        genresResponse = () => json([drama]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByRole("heading", { name: "Drama" })).toBeInTheDocument();
        expect(screen.queryByText("No se pudieron cargar los géneros.")).not.toBeInTheDocument();
    });

    it("crea un género, lo suma a la lista y avisa con un toast", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /genre": () => json([drama]),
            "GET /movie": () => json([]),
            "POST /genre": () => json({ id: "g3", name: "Comedia", isActive: true }, 201),
        });
        renderDashboard();
        await screen.findByRole("heading", { name: "Drama" });

        await user.type(screen.getByLabelText("Nombre"), "Comedia");
        await user.click(screen.getByRole("button", { name: "Guardar género" }));

        expect(await screen.findByText("Género creado correctamente")).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Comedia" })).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveValue("");
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({ name: "Comedia" });
    });

    it("pide confirmación antes de eliminar y saca el género de la lista", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /genre": () => json([drama, terror]),
            "GET /movie": () => json([]),
            "DELETE /genre/g2": () => new Response(null, { status: 204 }),
        });
        renderDashboard();
        const card = (await screen.findByRole("heading", { name: "Terror" })).closest(".card");

        await user.click(within(card).getByRole("button", { name: "Eliminar" }));
        const dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Eliminar el género \"Terror\"?");
        await user.click(within(dialog).getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(await screen.findByText("Género eliminado")).toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Terror" })).not.toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Drama" })).toBeInTheDocument();
    });
});

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import MovieShowtimes from "./MovieShowtimes";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const problem = (status, detail) => new Response(JSON.stringify({ title: "Error", status, detail }), {
    status,
    headers: { "Content-Type": "application/problem+json" },
});

const screens = [{ id: "s1", name: "Sala 1" }, { id: "s2", name: "Sala 2" }];
const movies = [
    { id: "m1", title: "Matrix", durationMinutes: 120 },
    { id: "m2", title: "Up", durationMinutes: 90 },
];
const existing = { id: "f1", movieId: "m1", screenId: "s1", startTime: "2030-12-20T18:00:00", price: 5000 };

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(new URL(url), options) : json({ title: "Not Found", status: 404 }, 404));
});

const renderPanel = (props = {}) => render(
    <>
        <MovieShowtimes
            movieId="m1"
            movieDurationMinutes={120}
            movieSuggestedPrice={5000}
            screens={screens}
            movies={movies}
            {...props} />
        <ToastContainer />
    </>,
);

const fillForm = async (user, { screenName, date, time }) => {
    await user.selectOptions(screen.getByLabelText("Sala"), screenName);
    await user.type(screen.getByLabelText("Fecha"), date);
    await user.keyboard("{Escape}");
    await user.type(screen.getByLabelText("Hora de inicio"), time);
    await user.keyboard("{Escape}");
};

describe("MovieShowtimes", () => {
    afterEach(() => vi.restoreAllMocks());

    it("pide solo las funciones de la película y las lista con sala, fecha y precio", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({ "GET /showtime/movie/m1": () => json([existing]) });
        renderPanel();

        await user.click(await screen.findByRole("button", { name: "Ver funciones (1)" }));

        expect(screen.getByText(/^Sala 1 · .+ · \$\s5\.000,00$/)).toBeInTheDocument();
        expect(fetchSpy).toHaveBeenCalledTimes(1);
    });

    it("crea una función con la sala, la fecha y la hora elegidas, y cierra el formulario", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /showtime/movie/m1": () => json([]),
            "GET /showtime/screen/s2": () => json([]),
            "POST /showtime": (_url, options) => json({ id: "f2", ...JSON.parse(options.body) }, 201),
        });
        renderPanel();
        await screen.findByRole("button", { name: "Ver funciones (0)" });

        await user.click(screen.getByRole("button", { name: "Agregar función" }));
        expect(screen.getByLabelText("Precio")).toHaveValue(5000);
        await fillForm(user, { screenName: "Sala 2", date: "20/12/2030", time: "21:00" });

        expect(await screen.findByText("Sala libre ese día.")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Guardar función" }));

        expect(await screen.findByText("Función creada correctamente")).toBeInTheDocument();
        expect(screen.queryByLabelText("Sala")).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Ver funciones (1)" })).toBeInTheDocument();
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({ movieId: "m1", screenId: "s2", startTime: "2030-12-20T21:00:00", price: 5000 });
    });

    it("avisa la superposición antes de guardar y no manda el alta", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /showtime/movie/m1": () => json([]),
            "GET /showtime/screen/s1": (url) => json(url.searchParams.get("date") === "2030-12-20" ? [existing] : []),
        });
        renderPanel();
        await screen.findByRole("button", { name: "Ver funciones (0)" });

        await user.click(screen.getByRole("button", { name: "Agregar función" }));
        await fillForm(user, { screenName: "Sala 1", date: "20/12/2030", time: "19:00" });

        expect(await screen.findByText(/Se superpone con "Matrix"/)).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Guardar función" }));

        expect(await screen.findByText(/Esa franja se superpone con "Matrix"/)).toBeInTheDocument();
        expect(fetchSpy.mock.calls.some(([, options]) => options?.method === "POST")).toBe(false);
    });

    it("sin completar marca los campos y pone el foco en la sala", async () => {
        const user = userEvent.setup();
        mockApi({ "GET /showtime/movie/m1": () => json([]) });
        renderPanel({ movieSuggestedPrice: null });
        await screen.findByRole("button", { name: "Ver funciones (0)" });

        await user.click(screen.getByRole("button", { name: "Agregar función" }));
        await user.click(screen.getByRole("button", { name: "Guardar función" }));

        expect(screen.getByText("Elegí una sala")).toBeInTheDocument();
        expect(screen.getByText("Elegí una fecha")).toBeInTheDocument();
        expect(screen.getByText("El precio es obligatorio")).toBeInTheDocument();
        expect(screen.getByLabelText("Sala")).toHaveFocus();
    });

    it("pide confirmación para eliminar y, si el back lo rechaza, deja la función y muestra el motivo", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /showtime/movie/m1": () => json([existing]),
            "DELETE /showtime/f1": () => problem(409, "La función tiene entradas vendidas."),
        });
        renderPanel();
        await user.click(await screen.findByRole("button", { name: "Ver funciones (1)" }));

        await user.click(screen.getByRole("button", { name: /Eliminar la función de Sala 1/ }));
        const dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Eliminar la función de Sala 1");
        await user.click(within(dialog).getByRole("button", { name: "Sí, deseo eliminarla" }));

        expect(await screen.findByText("La función tiene entradas vendidas.")).toBeInTheDocument();
        expect(screen.getByText(/^Sala 1 · /)).toBeInTheDocument();
    });

    it("elimina la función confirmada", async () => {
        const user = userEvent.setup();
        mockApi({
            "GET /showtime/movie/m1": () => json([existing]),
            "DELETE /showtime/f1": () => new Response(null, { status: 204 }),
        });
        renderPanel();
        await user.click(await screen.findByRole("button", { name: "Ver funciones (1)" }));

        await user.click(screen.getByRole("button", { name: /Eliminar la función de Sala 1/ }));
        await user.click(within(await screen.findByRole("dialog")).getByRole("button", { name: "Sí, deseo eliminarla" }));

        expect(await screen.findByText("Función eliminada")).toBeInTheDocument();
        expect(screen.getByText("Todavía no hay funciones para esta película.")).toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlas", async () => {
        const user = userEvent.setup();
        let showtimesResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ "GET /showtime/movie/m1": () => showtimesResponse() });
        renderPanel();

        await user.click(screen.getByRole("button", { name: "Ver funciones" }));
        expect(await screen.findByText("No se pudieron cargar las funciones de esta película.")).toBeInTheDocument();

        showtimesResponse = () => json([existing]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await screen.findByText(/^Sala 1 · /)).toBeInTheDocument();
    });
});

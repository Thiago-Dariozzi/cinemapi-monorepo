import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import { nextDateKeys } from "../../../utils/dates";
import AuthContextProvider from "../../services/auth/AuthContextProvider";
import MovieDetailPage from "./MovieDetailPage";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const problem = (status, detail) => new Response(JSON.stringify({ title: "Error", status, detail }), {
    status,
    headers: { "Content-Type": "application/problem+json" },
});

const [today, tomorrow] = nextDateKeys(2, new Date());

const matrix = {
    id: "m1",
    title: "Matrix",
    genreId: "g1",
    durationMinutes: 136,
    synopsis: "Un hacker descubre la verdad.",
    releaseDate: "1999-03-31T00:00:00",
    imageUrl: null,
    isShowing: true,
};

const showtime = (id, date, time, screenName, availableSeats) => ({
    id, startTime: `${date}T${time}:00`, screenId: `s-${id}`, screenName, price: 5000, totalSeats: 100, availableSeats,
});

const schedule = [
    { date: today, showtimes: [showtime("f1", today, "18:00", "Sala 1", 50)] },
    { date: tomorrow, showtimes: [showtime("f2", tomorrow, "21:00", "Sala 2", 0), showtime("f3", tomorrow, "22:30", "Sala 3", 5)] },
];

const mockApi = ({ movie = () => json(matrix), days = () => json(schedule) } = {}) =>
    vi.spyOn(globalThis, "fetch").mockImplementation((url) => {
        const { pathname } = new URL(url);
        if (pathname === "/movie/m1") return Promise.resolve(movie());
        if (pathname === "/movie/m1/showtimes") return Promise.resolve(days());
        if (pathname === "/genre") return Promise.resolve(json([{ id: "g1", name: "Ciencia ficción" }]));
        return Promise.resolve(json({ title: "Not Found", status: 404 }, 404));
    });

const LoginProbe = () => {
    const location = useLocation();
    return <p>Login: volver a {location.state?.from}. {location.state?.notice}</p>;
};

const renderDetail = ({ path = "/cartelera/m1", role } = {}) => {
    if (role) localStorage.setItem("cinemapi-token", fakeToken({ role }));
    return render(
        <AuthContextProvider>
            <MemoryRouter initialEntries={[path]}>
                <Routes>
                    <Route path="/cartelera/:movieId" element={<MovieDetailPage />} />
                    <Route path="/login" element={<LoginProbe />} />
                    <Route path="/panel/funciones/:showtimeId/comprar" element={<p>Comprar la función</p>} />
                </Routes>
            </MemoryRouter>
        </AuthContextProvider>,
    );
};

const buyButtons = () => screen.queryAllByRole("button", { name: /^Comprar para las/ });

describe("MovieDetailPage", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra la película con género, duración y estreno, sin emoji, y las funciones del primer día", async () => {
        mockApi();
        renderDetail();

        expect(await screen.findByRole("heading", { level: 1, name: "Matrix" })).toBeInTheDocument();
        expect(await screen.findByText("Ciencia ficción")).toBeInTheDocument();
        expect(screen.getByText(/Estreno:/)).toBeInTheDocument();
        expect(screen.getByText("Un hacker descubre la verdad.")).toBeInTheDocument();
        expect(await screen.findByRole("button", { name: /^Comprar para las .+ en Sala 1, 50 libres$/ })).toBeInTheDocument();
        expect(document.body.textContent).not.toMatch(/⏱️|📅|←/u);
    });

    it("elegir otro día lo marca y muestra sus funciones; la agotada no se puede comprar", async () => {
        const user = userEvent.setup();
        mockApi();
        renderDetail();
        const days = await screen.findByRole("group", { name: "Días con funciones" });

        await user.click(within(days).getByRole("button", { name: /Mañana/ }));

        expect(within(days).getByRole("button", { name: /Mañana/ })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByText("Agotada")).toBeInTheDocument();
        expect(buyButtons()).toHaveLength(1);
        expect(buyButtons()[0]).toHaveAccessibleName(/en Sala 3, ¡Últimas 5!$/);
    });

    it("el día de la URL arranca elegido", async () => {
        mockApi();
        renderDetail({ path: `/cartelera/m1?dia=${tomorrow}` });

        expect(await screen.findByRole("button", { name: /en Sala 3/ })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: /en Sala 1/ })).not.toBeInTheDocument();
    });

    it("sin sesión, Comprar lleva al login con la vuelta a la ficha y el aviso", async () => {
        const user = userEvent.setup();
        mockApi();
        renderDetail();

        await user.click(await screen.findByRole("button", { name: /en Sala 1/ }));

        expect(await screen.findByText(new RegExp(`Login: volver a /cartelera/m1\\?dia=${today}\\. Ingresá o creá tu cuenta`))).toBeInTheDocument();
    });

    it("un cliente va a comprar la función elegida", async () => {
        const user = userEvent.setup();
        mockApi();
        renderDetail({ role: ROLES.client });

        await user.click(await screen.findByRole("button", { name: /en Sala 1/ }));

        expect(await screen.findByText("Comprar la función")).toBeInTheDocument();
    });

    it("el staff ve los horarios con un aviso y sin botones de compra", async () => {
        mockApi();
        renderDetail({ role: ROLES.admin });

        expect(await screen.findByText("Entraste como staff: la compra de entradas es para clientes.")).toBeInTheDocument();
        expect(screen.getByText("50 libres")).toBeInTheDocument();
        expect(buyButtons()).toHaveLength(0);
    });

    it("si la película no existe lo avisa y ofrece volver a la cartelera", async () => {
        mockApi({ movie: () => problem(404, "No existe") });
        renderDetail();

        expect(await screen.findByText("No encontramos esa película. Puede que ya no esté en cartelera.")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Volver a la cartelera" })).toHaveAttribute("href", "/cartelera");
    });

    it("sin funciones ofrece ver otras películas, y fuera de cartelera no muestra horarios", async () => {
        mockApi({ days: () => json([]) });
        const { unmount } = renderDetail();

        expect(await screen.findByText("Por ahora no hay funciones programadas.")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ver otras películas" })).toHaveAttribute("href", "/cartelera");
        unmount();
        vi.restoreAllMocks();

        mockApi({ movie: () => json({ ...matrix, isShowing: false }) });
        renderDetail();
        expect(await screen.findByText("Esta película no está en cartelera.")).toBeInTheDocument();
    });
});

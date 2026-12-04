import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatMoney } from "../../../utils/money";
import ReportsPage from "./ReportsPage";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const problem = (status, detail) => new Response(JSON.stringify({ title: "Error", status, detail }), {
    status,
    headers: { "Content-Type": "application/problem+json" },
});

const salesReport = (from, to, byMovie = [{
    movieId: "m1",
    movieTitle: "Matrix",
    purchases: 2,
    ticketsSold: 3,
    ticketRevenue: 3000,
    feesCollected: 300,
    totalRevenue: 3300,
}]) => ({
    from,
    to,
    purchases: 2,
    ticketsSold: 3,
    ticketsCancelled: 1,
    ticketRevenue: 3000,
    feesCollected: 300,
    totalRevenue: 3300,
    byMovie,
});

const occupancyReport = (date, showtimes = [{
    showtimeId: "f1",
    startTime: `${date}T21:00:00`,
    movieId: "m1",
    movieTitle: "Matrix",
    screenId: "s1",
    screenName: "Sala 1",
    totalSeats: 100,
    soldSeats: 45,
    occupancyPercentage: 45,
}]) => ({ date, totalSeats: 100, soldSeats: 45, occupancyPercentage: 45, showtimes });

const mockApi = ({ sales, occupancy }) => vi.spyOn(globalThis, "fetch").mockImplementation((url) => {
    const { pathname, searchParams } = new URL(url);
    if (pathname === "/reports/sales") return Promise.resolve(sales(searchParams.get("from"), searchParams.get("to")));
    if (pathname === "/reports/occupancy") return Promise.resolve(occupancy(searchParams.get("date")));
    return Promise.resolve(json({ title: "Not Found", status: 404 }, 404));
});

const requestedSales = (fetchSpy) => fetchSpy.mock.calls
    .map(([url]) => new URL(url))
    .filter((url) => url.pathname === "/reports/sales")
    .map((url) => url.search);

const salesSection = () => screen.getByRole("region", { name: "Ventas" });
const occupancySection = () => screen.getByRole("region", { name: "Ocupación" });

describe("ReportsPage", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["Date"] });
        vi.setSystemTime(new Date(2026, 11, 4, 10, 0));
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("arranca con este mes y hoy, y muestra lo que suma el back sin emoji", async () => {
        mockApi({
            sales: (from, to) => json(salesReport(from, to)),
            occupancy: (date) => json(occupancyReport(date)),
        });
        render(<ReportsPage />);

        expect(screen.getByRole("heading", { level: 1, name: "Reportes" })).toBeInTheDocument();
        expect(await within(salesSection()).findByText(/Mostrando compras del martes, 1 de diciembre al viernes, 4 de diciembre/)).toBeInTheDocument();
        expect(within(salesSection()).getByRole("button", { name: "Este mes" })).toHaveAttribute("aria-pressed", "true");
        const movieRow = within(salesSection()).getByRole("row", { name: /Matrix/ });
        expect(within(movieRow).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["2", "3", formatMoney(3000), formatMoney(300), formatMoney(3300)]);
        expect(within(salesSection()).getByText("Entradas canceladas")).toBeInTheDocument();

        expect(await within(occupancySection()).findByText("Funciones del viernes, 4 de diciembre.")).toBeInTheDocument();
        expect(within(occupancySection()).getByRole("row", { name: /Matrix/ })).toHaveTextContent("45 / 100");
        expect(document.body.textContent).not.toMatch(/📊/u);
    });

    it("un rango rápido pide su período y el formulario manda las fechas elegidas", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            sales: (from, to) => json(salesReport(from, to)),
            occupancy: (date) => json(occupancyReport(date)),
        });
        render(<ReportsPage />);
        await within(salesSection()).findByText(/Mostrando compras/);

        await user.click(within(salesSection()).getByRole("button", { name: "Mes anterior" }));
        expect(await within(salesSection()).findByText(/del domingo, 1 de noviembre al lunes, 30 de noviembre/)).toBeInTheDocument();
        expect(within(salesSection()).getByRole("button", { name: "Mes anterior" })).toHaveAttribute("aria-pressed", "true");

        const from = within(salesSection()).getByLabelText("Vendidas desde");
        await user.clear(from);
        await user.type(from, "2026-10-15");
        await user.click(within(salesSection()).getByRole("button", { name: "Ver reporte" }));

        expect(await within(salesSection()).findByText(/del jueves, 15 de octubre/)).toBeInTheDocument();
        expect(requestedSales(fetchSpy)).toEqual([
            "?from=2026-12-01&to=2026-12-04",
            "?from=2026-11-01&to=2026-11-30",
            "?from=2026-10-15&to=2026-11-30",
        ]);
    });

    it("un rango que rechaza el back muestra su mensaje sin Reintentar", async () => {
        const user = userEvent.setup();
        mockApi({
            sales: (from, to) => (from > to
                ? problem(400, "La fecha 'desde' no puede ser posterior a la fecha 'hasta'.")
                : json(salesReport(from, to))),
            occupancy: (date) => json(occupancyReport(date)),
        });
        render(<ReportsPage />);
        await within(salesSection()).findByText(/Mostrando compras/);

        const from = within(salesSection()).getByLabelText("Vendidas desde");
        await user.clear(from);
        await user.type(from, "2026-12-20");
        await user.click(within(salesSection()).getByRole("button", { name: "Ver reporte" }));

        expect(await within(salesSection()).findByText("La fecha 'desde' no puede ser posterior a la fecha 'hasta'.")).toBeInTheDocument();
        expect(within(salesSection()).queryByRole("button", { name: "Reintentar" })).not.toBeInTheDocument();
    });

    it("si un reporte falla muestra el error con Reintentar, y sin datos lo dice", async () => {
        const user = userEvent.setup();
        let salesResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({
            sales: (from, to) => salesResponse(from, to),
            occupancy: (date) => json(occupancyReport(date, [])),
        });
        render(<ReportsPage />);

        expect(await within(occupancySection()).findByText("No hay funciones ese día.")).toBeInTheDocument();
        await within(salesSection()).findByRole("button", { name: "Reintentar" });
        salesResponse = (from, to) => json(salesReport(from, to, []));
        await user.click(within(salesSection()).getByRole("button", { name: "Reintentar" }));

        expect(await within(salesSection()).findByText("No hubo ventas confirmadas en ese período.")).toBeInTheDocument();
    });

    it("elegir otro día pide la ocupación de ese día", async () => {
        const user = userEvent.setup();
        mockApi({
            sales: (from, to) => json(salesReport(from, to)),
            occupancy: (date) => json(occupancyReport(date)),
        });
        render(<ReportsPage />);
        await within(occupancySection()).findByText(/Funciones del/);

        const day = within(occupancySection()).getByLabelText("Día");
        await user.clear(day);
        await user.type(day, "2026-12-10");
        await user.click(within(occupancySection()).getByRole("button", { name: "Ver ocupación" }));

        expect(await within(occupancySection()).findByText("Funciones del jueves, 10 de diciembre.")).toBeInTheDocument();
    });
});

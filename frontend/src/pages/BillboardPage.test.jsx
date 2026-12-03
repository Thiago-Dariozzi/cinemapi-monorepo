import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import BillboardPage from "./BillboardPage";

const jsonResponse = (body) => new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" }
});

const renderBillboard = (path) => render(
    <MemoryRouter initialEntries={[path]}>
        <BillboardPage />
    </MemoryRouter>
);

describe("BillboardPage", () => {
    afterEach(() => vi.restoreAllMocks());

    it("pide la cartelera con el género de la URL tal cual, sin validarlo en el front", async () => {
        const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(() => Promise.resolve(jsonResponse([])));

        renderBillboard("/cartelera?genero=no-es-un-id");

        expect(await screen.findByText(/No hay películas/i)).toBeInTheDocument();
        const urls = fetchSpy.mock.calls.map(([url]) => String(url));
        expect(urls.some((url) => url.includes("/movie/active?genreId=no-es-un-id"))).toBe(true);
    });
});

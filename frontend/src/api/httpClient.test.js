import { afterEach, describe, expect, it, vi } from "vitest";

describe("httpClient", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
        vi.resetModules();
    });

    it("si falta VITE_API_URL falla al cargar con un mensaje claro", async () => {
        vi.stubEnv("VITE_API_URL", "");
        vi.resetModules();

        await expect(import("./httpClient")).rejects.toThrow("Falta VITE_API_URL");
    });

    it("arma la URL del pedido con VITE_API_URL", async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify([]), { status: 200 }));
        vi.stubGlobal("fetch", fetchMock);
        const { request } = await import("./httpClient");

        await request("/genre");

        expect(fetchMock).toHaveBeenCalledWith("http://api.test/genre", expect.any(Object));
    });
});

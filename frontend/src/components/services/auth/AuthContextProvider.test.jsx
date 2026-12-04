import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useContext } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { request } from "../../../api/httpClient";
import { ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import { AuthContext } from "./auth.context";
import AuthContextProvider from "./AuthContextProvider";

const SessionProbe = () => {
    const { user, isAuthenticated, isSessionExpired, handleUserLogin, handleUserLogout } = useContext(AuthContext);
    const handleLoginClick = () => handleUserLogin(fakeToken({ role: ROLES.admin, name: "Admin Demo" }));

    return (
        <>
            <p>{isAuthenticated ? `${user.name} (${user.role})` : "Sin sesión"}</p>
            {isSessionExpired && <p>Sesión vencida</p>}
            <button type="button" onClick={handleLoginClick}>Ingresar</button>
            <button type="button" onClick={handleUserLogout}>Salir</button>
        </>
    );
};

const renderProvider = () => render(<AuthContextProvider><SessionProbe /></AuthContextProvider>);

describe("AuthContextProvider", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it("arranca con la sesión del token guardado", () => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.client, name: "Cliente Demo" }));
        renderProvider();

        expect(screen.getByText("Cliente Demo (Client)")).toBeInTheDocument();
    });

    it("ignora un token vencido", () => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.client, expiresInSeconds: -10 }));
        renderProvider();

        expect(screen.getByText("Sin sesión")).toBeInTheDocument();
    });

    it("al ingresar guarda el token y al salir lo borra", async () => {
        const user = userEvent.setup();
        renderProvider();

        await user.click(screen.getByRole("button", { name: "Ingresar" }));
        expect(screen.getByText("Admin Demo (Admin)")).toBeInTheDocument();
        expect(localStorage.getItem("cinemapi-token")).not.toBeNull();

        await user.click(screen.getByRole("button", { name: "Salir" }));
        expect(screen.getByText("Sin sesión")).toBeInTheDocument();
        expect(localStorage.getItem("cinemapi-token")).toBeNull();
        expect(screen.queryByText("Sesión vencida")).not.toBeInTheDocument();
    });

    it("manda el token en los pedidos y un 401 cierra la sesión avisando que venció", async () => {
        const token = fakeToken({ role: ROLES.client, name: "Cliente Demo" });
        localStorage.setItem("cinemapi-token", token);
        const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 401 }));
        renderProvider();

        await act(async () => {
            await expect(request("/purchase/mine")).rejects.toThrow();
        });

        expect(fetchSpy.mock.calls[0][1].headers.Authorization).toBe(`Bearer ${token}`);
        expect(screen.getByText("Sin sesión")).toBeInTheDocument();
        expect(screen.getByText("Sesión vencida")).toBeInTheDocument();
    });

    it("cierra la sesión cuando vence el token", () => {
        vi.useFakeTimers();
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.client, name: "Cliente Demo", expiresInSeconds: 60 }));
        renderProvider();

        act(() => vi.advanceTimersByTime(60 * 1000));

        expect(screen.getByText("Sin sesión")).toBeInTheDocument();
        expect(screen.getByText("Sesión vencida")).toBeInTheDocument();
    });

    it("refleja el cierre de sesión hecho en otra pestaña", () => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.client, name: "Cliente Demo" }));
        renderProvider();

        act(() => {
            localStorage.removeItem("cinemapi-token");
            window.dispatchEvent(new StorageEvent("storage", { key: "cinemapi-token", newValue: null }));
        });

        expect(screen.getByText("Sin sesión")).toBeInTheDocument();
    });
});

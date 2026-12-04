import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeToken } from "../../../test/fakeToken";
import AuthContextProvider from "../../services/auth/AuthContextProvider";
import Profile from "./Profile";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const renderProfile = () => render(
    <AuthContextProvider>
        <Profile />
        <ToastContainer />
    </AuthContextProvider>,
);

describe("Profile", () => {
    beforeEach(() => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: "Client", name: "Ana", email: "ana@cine.test" }));
    });

    afterEach(() => {
        localStorage.clear();
        vi.restoreAllMocks();
    });

    it("muestra el título sin emoji, el email y el rol, y el nombre precargado", () => {
        renderProfile();

        expect(screen.getByRole("heading", { level: 1, name: "Mi perfil" })).toBeInTheDocument();
        expect(document.body.textContent).not.toMatch(/👤/u);
        expect(screen.getByText("ana@cine.test")).toBeInTheDocument();
        expect(screen.getByText(/Cliente/)).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveValue("Ana");
    });

    it("guarda el nombre con PUT /auth/me y avisa con un toast", async () => {
        const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 204 }));
        renderProfile();

        await userEvent.clear(screen.getByLabelText("Nombre"));
        await userEvent.type(screen.getByLabelText("Nombre"), "Ana María ");
        await userEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));

        expect(await screen.findByText("Tus datos se actualizaron.")).toBeInTheDocument();
        const [url, options] = fetchSpy.mock.calls[0];
        expect(new URL(url).pathname).toBe("/auth/me");
        expect(options.method).toBe("PUT");
        expect(JSON.parse(options.body)).toEqual({ name: "Ana María" });
    });

    it("un error del back al cambiar la contraseña sale en un toast", async () => {
        vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ title: "Error", status: 400, detail: "La contraseña actual no es correcta." }, 400));
        renderProfile();

        await userEvent.type(screen.getByLabelText("Contraseña actual"), "Vieja1234");
        await userEvent.type(screen.getByLabelText("Contraseña nueva"), "Nueva1234");
        await userEvent.type(screen.getByLabelText("Repetir contraseña nueva"), "Nueva1234");
        await userEvent.click(screen.getByRole("button", { name: "Cambiar contraseña" }));

        expect(await screen.findByText("La contraseña actual no es correcta.")).toBeInTheDocument();
    });
});

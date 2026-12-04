import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import AuthContextProvider from "../../services/auth/AuthContextProvider";
import Login from "./Login";

const problem = (status, detail) =>
    new Response(JSON.stringify({ title: "Error", status, detail }), {
        status,
        headers: { "Content-Type": "application/problem+json" },
    });

const renderLogin = () => render(
    <AuthContextProvider>
        <MemoryRouter initialEntries={["/login"]}>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/cartelera" element={<p>Cartelera</p>} />
            </Routes>
            <ToastContainer />
        </MemoryRouter>
    </AuthContextProvider>,
);

describe("Login", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra el título sin emoji y el link para registrarse", () => {
        renderLogin();

        expect(screen.getByRole("heading", { name: "Ingresar" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Registrate" })).toHaveAttribute("href", "/registro");
    });

    it("muestra el mensaje del backend cuando las credenciales son incorrectas", async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, "fetch").mockResolvedValue(problem(401, "Email o contraseña incorrectos."));
        renderLogin();

        await user.type(screen.getByLabelText("Email"), "cliente@cinemapi.com");
        await user.type(screen.getByLabelText("Contraseña"), "incorrecta");
        await user.click(screen.getByRole("button", { name: "Ingresar" }));

        expect(await screen.findByText("Email o contraseña incorrectos.")).toBeInTheDocument();
        expect(localStorage.getItem("cinemapi-token")).toBeNull();
        expect(screen.getByLabelText("Email")).toHaveValue("cliente@cinemapi.com");
        expect(screen.getByLabelText("Contraseña")).toHaveValue("incorrecta");
    });

    it("ingresa, guarda el token y lleva a la cartelera", async () => {
        const user = userEvent.setup();
        const token = fakeToken({ role: ROLES.client, name: "Cliente Demo" });
        vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ token }), { status: 200 }));
        renderLogin();

        await user.type(screen.getByLabelText("Email"), "cliente@cinemapi.com");
        await user.type(screen.getByLabelText("Contraseña"), "Clave-de-prueba1");
        await user.click(screen.getByRole("button", { name: "Ingresar" }));

        expect(await screen.findByText("Cartelera")).toBeInTheDocument();
        expect(localStorage.getItem("cinemapi-token")).toBe(token);
    });

    it("no llama a la API si el email no tiene formato válido", async () => {
        const user = userEvent.setup();
        const fetchSpy = vi.spyOn(globalThis, "fetch");
        renderLogin();

        await user.type(screen.getByLabelText("Email"), "no-es-un-email");
        await user.type(screen.getByLabelText("Contraseña"), "algo");
        await user.click(screen.getByRole("button", { name: "Ingresar" }));

        expect(fetchSpy).not.toHaveBeenCalled();
        expect(screen.getByText("El email no tiene un formato válido")).toBeInTheDocument();
        expect(screen.getByLabelText("Email")).toHaveFocus();
    });

    it("muestra un error claro si el servidor no responde", async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
        renderLogin();

        await user.type(screen.getByLabelText("Email"), "cliente@cinemapi.com");
        await user.type(screen.getByLabelText("Contraseña"), "clave-de-prueba");
        await user.click(screen.getByRole("button", { name: "Ingresar" }));

        expect(await screen.findByText("No se pudo iniciar sesión")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Ingresar" })).toBeEnabled();
    });
});

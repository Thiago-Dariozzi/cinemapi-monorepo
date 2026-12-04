import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import AuthContextProvider from "../../services/auth/AuthContextProvider";
import Register from "./Register";

const problem = (status, detail) =>
    new Response(JSON.stringify({ title: "Error", status, detail }), {
        status,
        headers: { "Content-Type": "application/problem+json" },
    });

const renderRegister = () => render(
    <AuthContextProvider>
        <MemoryRouter initialEntries={["/registro"]}>
            <Routes>
                <Route path="/registro" element={<Register />} />
                <Route path="/cartelera" element={<p>Cartelera</p>} />
            </Routes>
            <ToastContainer />
        </MemoryRouter>
    </AuthContextProvider>,
);

const fillForm = async (user, { password = "Clave-segura1", confirmPassword = password } = {}) => {
    await user.type(screen.getByLabelText("Nombre"), "Beto Prueba");
    await user.type(screen.getByLabelText("Email"), "beto@cinemapi.com");
    await user.type(screen.getByLabelText("Contraseña"), password);
    await user.type(screen.getByLabelText("Repetir contraseña"), confirmPassword);
    await user.click(screen.getByRole("button", { name: "Registrarme" }));
};

describe("Register", () => {
    afterEach(() => vi.restoreAllMocks());

    it("muestra el título sin emoji y el link para ingresar", () => {
        renderRegister();

        expect(screen.getByRole("heading", { name: "Crear cuenta" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Ingresá" })).toHaveAttribute("href", "/login");
    });

    it("no llama a la API si las contraseñas no coinciden", async () => {
        const user = userEvent.setup();
        const fetchSpy = vi.spyOn(globalThis, "fetch");
        renderRegister();

        await fillForm(user, { confirmPassword: "Otra-clave1" });

        expect(fetchSpy).not.toHaveBeenCalled();
        expect(screen.getByText("Las contraseñas no coinciden")).toBeInTheDocument();
    });

    it("muestra la regla de la contraseña y no llama a la API si falta una mayúscula", async () => {
        const user = userEvent.setup();
        const fetchSpy = vi.spyOn(globalThis, "fetch");
        renderRegister();

        expect(screen.getByLabelText("Contraseña")).toHaveAccessibleDescription(
            "Entre 8 y 100 caracteres, con al menos una mayúscula y una minúscula.",
        );

        await fillForm(user, { password: "clave-segura1" });

        expect(fetchSpy).not.toHaveBeenCalled();
        expect(screen.getByText("La contraseña debe tener al menos una mayúscula y una minúscula")).toBeInTheDocument();
        expect(screen.getByLabelText("Contraseña")).toHaveFocus();
    });

    it("crea la cuenta, inicia la sesión y lleva a la cartelera", async () => {
        const user = userEvent.setup();
        const token = fakeToken({ role: ROLES.client, name: "Beto Prueba" });
        vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ token }), { status: 200 }));
        renderRegister();

        await fillForm(user);

        expect(await screen.findByText("Cartelera")).toBeInTheDocument();
        expect(localStorage.getItem("cinemapi-token")).toBe(token);
    });

    it("muestra el error del back y conserva lo escrito", async () => {
        const user = userEvent.setup();
        vi.spyOn(globalThis, "fetch").mockResolvedValue(problem(409, "Ya existe un usuario con ese email."));
        renderRegister();

        await fillForm(user);

        expect(await screen.findByText("Ya existe un usuario con ese email.")).toBeInTheDocument();
        expect(screen.getByLabelText("Nombre")).toHaveValue("Beto Prueba");
        expect(screen.getByLabelText("Email")).toHaveValue("beto@cinemapi.com");
    });
});

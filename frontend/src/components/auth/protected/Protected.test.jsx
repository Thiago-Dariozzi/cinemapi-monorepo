import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { describe, expect, it } from "vitest";
import { ROLES, STAFF_ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import AuthContextProvider from "../../services/auth/AuthContextProvider";
import Protected from "./Protected";

const signInAs = (role) => localStorage.setItem("cinemapi-token", fakeToken({ role }));

const LoginProbe = () => {
    const location = useLocation();
    return <p>Login (volver a {location.state?.from ?? "ningún lado"})</p>;
};

const renderAt = (path) => render(
    <AuthContextProvider>
        <MemoryRouter initialEntries={[path]}>
            <Routes>
                <Route path="/login" element={<LoginProbe />} />
                <Route path="/cartelera" element={<p>Cartelera</p>} />
                <Route path="/admin/peliculas" element={<p>Panel del staff</p>} />
                <Route element={<Protected roles={STAFF_ROLES} />}>
                    <Route path="/admin/ventas" element={<p>Ventas</p>} />
                    <Route element={<Protected roles={[ROLES.superAdmin]} />}>
                        <Route path="/admin/cargos" element={<p>Cargos</p>} />
                    </Route>
                </Route>
                <Route element={<Protected roles={[ROLES.client]} />}>
                    <Route path="/panel/mis-entradas" element={<p>Mis entradas</p>} />
                </Route>
                <Route element={<Protected />}>
                    <Route path="/perfil" element={<p>Perfil</p>} />
                </Route>
            </Routes>
        </MemoryRouter>
    </AuthContextProvider>,
);

describe("Protected", () => {
    it("sin sesión manda al login recordando a dónde se quería ir", () => {
        renderAt("/panel/mis-entradas?compra=1");

        expect(screen.getByText("Login (volver a /panel/mis-entradas?compra=1)")).toBeInTheDocument();
        expect(screen.queryByText("Mis entradas")).not.toBeInTheDocument();
    });

    it("deja pasar a un cliente a sus pantallas", () => {
        signInAs(ROLES.client);
        renderAt("/panel/mis-entradas");

        expect(screen.getByText("Mis entradas")).toBeInTheDocument();
    });

    it("a un cliente que entra a una pantalla del staff lo manda a la cartelera", () => {
        signInAs(ROLES.client);
        renderAt("/admin/ventas");

        expect(screen.getByText("Cartelera")).toBeInTheDocument();
        expect(screen.queryByText("Ventas")).not.toBeInTheDocument();
    });

    it("deja pasar a un Admin a Ventas", () => {
        signInAs(ROLES.admin);
        renderAt("/admin/ventas");

        expect(screen.getByText("Ventas")).toBeInTheDocument();
    });

    it("a un Admin que entra a Cargos (solo SuperAdmin) lo manda a su panel", () => {
        signInAs(ROLES.admin);
        renderAt("/admin/cargos");

        expect(screen.getByText("Panel del staff")).toBeInTheDocument();
        expect(screen.queryByText("Cargos")).not.toBeInTheDocument();
    });

    it("deja pasar a un SuperAdmin a Cargos, anidada dentro de las rutas del staff", () => {
        signInAs(ROLES.superAdmin);
        renderAt("/admin/cargos");

        expect(screen.getByText("Cargos")).toBeInTheDocument();
    });

    it("a un Admin que entra a una pantalla del cliente lo manda a su panel", () => {
        signInAs(ROLES.admin);
        renderAt("/panel/mis-entradas");

        expect(screen.getByText("Panel del staff")).toBeInTheDocument();
    });

    it("sin roles deja pasar a cualquiera con sesión", () => {
        signInAs(ROLES.client);
        renderAt("/perfil");

        expect(screen.getByText("Perfil")).toBeInTheDocument();
    });

    it("trata una sesión vencida como si no hubiera sesión", () => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.client, expiresInSeconds: -10 }));
        renderAt("/panel/mis-entradas");

        expect(screen.getByText(/^Login/)).toBeInTheDocument();
    });
});

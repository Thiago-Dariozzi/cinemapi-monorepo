import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "../../../App";
import { ROLES } from "../../../auth/roles";
import { fakeToken } from "../../../test/fakeToken";
import AuthContextProvider from "../../services/auth/AuthContextProvider";

const renderAppAt = (path) => render(
    <AuthContextProvider>
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    </AuthContextProvider>,
);

describe("PageNotFound", () => {
    it("una ruta que no existe muestra el aviso y vuelve a la cartelera sin sesión", () => {
        renderAppAt("/no-existe");

        expect(screen.getByRole("heading", { name: "¡Oops! La página solicitada no fue encontrada" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Volver al inicio" })).toHaveAttribute("href", "/cartelera");
    });

    it("con un usuario del staff vuelve a su panel", () => {
        localStorage.setItem("cinemapi-token", fakeToken({ role: ROLES.admin }));
        renderAppAt("/admin/no-existe");

        expect(screen.getByRole("button", { name: "Volver al inicio" })).toHaveAttribute("href", "/admin/peliculas");
    });
});

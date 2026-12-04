import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AuthContainer from "./AuthContainer";

describe("AuthContainer", () => {
    it("muestra la marca y lo que recibe como children dentro de una Card", () => {
        render(
            <AuthContainer>
                <p>Formulario de prueba</p>
            </AuthContainer>
        );

        expect(screen.getByText("CinemAPI")).toBeInTheDocument();
        expect(screen.getByText("Formulario de prueba").closest(".card")).toBeInTheDocument();
    });
});

import { act, render, screen } from "@testing-library/react";
import { ToastContainer } from "react-toastify";
import { describe, expect, it } from "vitest";
import { errorToast, successToast } from "./notifications";

describe("notifications", () => {
    it("errorToast muestra el mensaje de error", async () => {
        render(<ToastContainer />);

        act(() => {
            errorToast("No se pudo guardar el género");
        });

        expect(await screen.findByText("No se pudo guardar el género")).toBeInTheDocument();
    });

    it("successToast muestra el mensaje de éxito", async () => {
        render(<ToastContainer />);

        act(() => {
            successToast("Género creado");
        });

        expect(await screen.findByText("Género creado")).toBeInTheDocument();
    });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { describe, expect, it, vi } from "vitest";
import NewMovie from "./NewMovie";
import { getExternalMovie, searchExternalMovies } from "../../../api/movieApi";

vi.mock("../../../api/movieApi", () => ({ searchExternalMovies: vi.fn(), getExternalMovie: vi.fn() }));

const genres = [{ id: "g1", name: "Ciencia ficción" }];

describe("NewMovie", () => {
    it("al elegir una película de TMDB precarga el formulario con su detalle", async () => {
        const user = userEvent.setup();
        searchExternalMovies.mockResolvedValue([{ externalId: 603, title: "Matrix", releaseDate: "1999-03-30", imageUrl: null }]);
        getExternalMovie.mockResolvedValue({
            externalId: 603,
            title: "Matrix",
            synopsis: "Un hacker descubre la verdad.",
            durationMinutes: 136,
            releaseDate: "1999-03-30",
            imageUrl: "https://image.tmdb.org/t/p/w500/matrix.jpg",
        });
        render(
            <>
                <NewMovie genres={genres} onAddMovie={vi.fn()} />
                <ToastContainer />
            </>
        );

        await user.type(screen.getByLabelText("Título a buscar"), "matrix");
        await user.click(screen.getByRole("button", { name: "Buscar" }));
        await user.click(await screen.findByRole("button", { name: "Usar los datos de Matrix" }));

        expect(getExternalMovie).toHaveBeenCalledWith(603);
        expect(await screen.findByLabelText("Título")).toHaveValue("Matrix");
        expect(screen.getByLabelText("Sinopsis")).toHaveValue("Un hacker descubre la verdad.");
        expect(screen.getByLabelText("Minutos")).toHaveValue(136);
        expect(screen.getByLabelText("Fecha de estreno")).toHaveValue("1999-03-30");
        expect(screen.getByLabelText("URL Imagen")).toHaveValue("https://image.tmdb.org/t/p/w500/matrix.jpg");
        expect(screen.getByText("Datos cargados desde TMDB: revisalos y elegí el género")).toBeInTheDocument();
    });

    it("el alta arranca con la duración vacía y ofrece los géneros recibidos", () => {
        render(<NewMovie genres={genres} onAddMovie={vi.fn()} />);

        expect(screen.getByLabelText("Minutos")).toHaveValue(null);
        expect(screen.getByRole("option", { name: "Ciencia ficción" })).toBeInTheDocument();
    });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ExternalMovieSearch from "./ExternalMovieSearch";
import { searchExternalMovies } from "../../../api/movieApi";

vi.mock("../../../api/movieApi", () => ({ searchExternalMovies: vi.fn() }));

const matrix = { externalId: 603, title: "Matrix", releaseDate: "1999-03-30", imageUrl: "https://image.tmdb.org/t/p/w500/matrix.jpg" };

const renderSearch = (onSelect = vi.fn()) => render(
    <>
        <ExternalMovieSearch onSelect={onSelect} />
        <ToastContainer />
    </>
);

const search = async (user, title) => {
    await user.type(screen.getByLabelText("Título a buscar"), title);
    await user.click(screen.getByRole("button", { name: "Buscar" }));
};

describe("ExternalMovieSearch", () => {
    beforeEach(() => {
        searchExternalMovies.mockReset();
    });

    it("no deja buscar con el título vacío y muestra la atribución de TMDB", () => {
        renderSearch();

        expect(screen.getByRole("button", { name: "Buscar" })).toBeDisabled();
        expect(screen.getByRole("link", { name: "TMDB" })).toHaveAttribute("href", "https://www.themoviedb.org");
        expect(screen.getByText(/TMDB no lo avala ni lo certifica/)).toBeInTheDocument();
    });

    it("muestra los resultados con año y póster, y al elegir uno avisa su id y limpia la búsqueda", async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn().mockResolvedValue();
        searchExternalMovies.mockResolvedValue([matrix]);
        renderSearch(onSelect);

        await search(user, "matrix");

        expect(searchExternalMovies).toHaveBeenCalledWith("matrix");
        expect(screen.getByText("(1999)")).toBeInTheDocument();
        expect(screen.getByAltText("Póster de Matrix")).toHaveAttribute("src", matrix.imageUrl);

        await user.click(screen.getByRole("button", { name: "Usar los datos de Matrix" }));

        expect(onSelect).toHaveBeenCalledWith(603);
        expect(screen.queryByText("Matrix")).not.toBeInTheDocument();
        expect(screen.getByLabelText("Título a buscar")).toHaveValue("");
    });

    it("avisa cuando no hay resultados", async () => {
        const user = userEvent.setup();
        searchExternalMovies.mockResolvedValue([]);
        renderSearch();

        await search(user, "zzzz");

        expect(screen.getByText("No se encontraron películas con ese título.")).toBeInTheDocument();
    });

    it("si TMDB falla muestra el error en un toast", async () => {
        const user = userEvent.setup();
        searchExternalMovies.mockRejectedValue(new Error("No se pudo consultar TMDB."));
        renderSearch();

        await search(user, "matrix");

        expect(await screen.findByText("No se pudo consultar TMDB.")).toBeInTheDocument();
    });
});

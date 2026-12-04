import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import MovieCard from "./MovieCard";

vi.mock("../../Showtimes/MovieFunctionsPanel", () => ({
    default: ({ screens, movieDurationMinutes }) => (
        <p>Panel con {screens.length} salas y {movieDurationMinutes} min</p>
    ),
}));

const genres = [{ id: "g1", name: "Drama" }];
const screens = [{ id: "s1", name: "Sala 1" }];

const movie = {
    id: "m1",
    title: "Película",
    synopsis: "Sinopsis",
    durationMinutes: 120,
    genreId: "g1",
    imageUrl: "",
    releaseDate: "2026-03-15T00:00:00",
    suggestedPrice: 1500,
    isShowing: true,
};

const renderCard = (props = {}) => render(
    <MovieCard {...movie} genres={genres} screens={screens} movies={[movie]} onEdit={vi.fn()} onDelete={vi.fn()} {...props} />,
);

describe("MovieCard", () => {
    it("muestra género, duración, precio con formatMoney, estado y el panel de funciones", () => {
        renderCard();

        expect(screen.getByRole("heading", { name: "Película" })).toBeInTheDocument();
        expect(screen.getByText("Drama")).toBeInTheDocument();
        expect(screen.getByText("120 min")).toBeInTheDocument();
        expect(screen.getByText(/^Precio sugerido: \$\s1\.500,00$/)).toBeInTheDocument();
        expect(screen.getByText("En cartelera")).toBeInTheDocument();
        expect(screen.getByText("Panel con 1 salas y 120 min")).toBeInTheDocument();
    });

    it("sin precio sugerido no muestra la línea y fuera de cartelera lo dice", () => {
        renderCard({ suggestedPrice: null, isShowing: false });

        expect(screen.queryByText(/Precio sugerido/)).not.toBeInTheDocument();
        expect(screen.getByText("Fuera de cartelera")).toBeInTheDocument();
    });

    it("al editar carga la fecha y el género, y no guarda un título vacío", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn();
        renderCard({ onEdit });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        expect(screen.getByLabelText("Fecha de estreno")).toHaveValue("2026-03-15");
        expect(screen.getByLabelText("Género")).toHaveValue("g1");
        expect(screen.queryByText(/Panel con/)).not.toBeInTheDocument();

        await user.clear(screen.getByLabelText("Título"));
        await user.click(screen.getByRole("button", { name: "Guardar" }));

        expect(screen.getByText("El título es obligatorio")).toBeInTheDocument();
        expect(screen.getByLabelText("Título")).toHaveFocus();
        expect(onEdit).not.toHaveBeenCalled();
    });

    it("guarda los cambios con el id de la película", async () => {
        const user = userEvent.setup();
        const onEdit = vi.fn().mockResolvedValue(null);
        renderCard({ onEdit });

        await user.click(screen.getByRole("button", { name: "Editar" }));
        await user.clear(screen.getByLabelText("Título"));
        await user.type(screen.getByLabelText("Título"), "Película editada");
        await user.click(screen.getByRole("button", { name: "Guardar" }));

        expect(onEdit).toHaveBeenCalledWith("m1", expect.objectContaining({
            id: "m1",
            title: "Película editada",
            releaseDate: "2026-03-15",
            genreId: "g1",
        }));
    });

    it("pide confirmación con el título antes de eliminar", async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn().mockResolvedValue(null);
        renderCard({ onDelete });

        await user.click(screen.getByRole("button", { name: "Eliminar" }));
        const dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Eliminar la película \"Película\"?");
        expect(onDelete).not.toHaveBeenCalled();

        await user.click(within(dialog).getByRole("button", { name: "Sí, deseo eliminarlo" }));

        expect(onDelete).toHaveBeenCalledWith("m1");
    });
});

import { useEntityCrud } from "../../hooks/useEntityCrud";
import { useEntityList } from "../../hooks/useEntityList";
import { getAllGenres, addGenre, updateGenre, deleteGenre } from "../../api/genreApi";
import { getAllMovies } from "../../api/movieApi";
import NewGenre from "./NewGenre";
import GenreContainer from "./GenreContainer";

const GenreDashboard = () => {
    const {
        list: genres,
        loading: isLoading,
        error,
        handleAdd,
        handleUpdate,
        handleDelete,
    } = useEntityCrud({
        fetchAll: getAllGenres,
        addFn: addGenre,
        updateFn: updateGenre,
        deleteFn: deleteGenre,
        messages: {
            fetchError: "No se pudo conectar con el servidor. ¿Está corriendo el backend?",
            addSuccess: "Género creado correctamente",
            updateSuccess: "Género actualizado correctamente",
            deleteSuccess: "Género eliminado",
        },
    });
    const { list: movies } = useEntityList(getAllMovies, "No se pudieron cargar las películas de cada género.");

    const movieCounts = {};
    movies.forEach((m) => {
        movieCounts[m.genreId] = (movieCounts[m.genreId] ?? 0) + 1;
    });

    if (isLoading) return <p className="msg-loading">Cargando géneros...</p>;

    return (
        <section className="dashboard">
            <h1 className="section-title">🎭 Géneros</h1>

            {error && <p className="msg-error">{error}</p>}

            <NewGenre onAddGenre={handleAdd} />

            {genres.length === 0 ? <p className="msg-empty">No hay géneros cargados</p> : null}

            <GenreContainer genres={genres} movieCounts={movieCounts} onEdit={handleUpdate} onDelete={handleDelete} />
        </section>
    );
};

export default GenreDashboard;

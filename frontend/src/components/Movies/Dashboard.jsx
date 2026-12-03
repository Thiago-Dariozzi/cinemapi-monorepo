import { useEntityCrud } from "../../hooks/useEntityCrud";
import { useEntityList } from "../../hooks/useEntityList";
import { getAllMovies, addMovie, deleteMovie, updateMovie } from "../../api/movieApi";
import { getAllGenres } from "../../api/genreApi";
import NewMovie from "./NewMovie";
import MovieContainer from "./MovieContainer";

const Dashboard = () => {
    const { list: movies, loading, error, handleAdd, handleUpdate, handleDelete } = useEntityCrud({
        fetchAll: getAllMovies,
        addFn: addMovie,
        updateFn: updateMovie,
        deleteFn: deleteMovie,
        messages: {
            fetchError: "No se pudo conectar con el servidor. ¿Está corriendo el backend?",
            addSuccess: "Película creada correctamente",
            updateSuccess: "Película actualizada correctamente",
            deleteSuccess: "Película eliminada",
        },
    });
    const { list: genres } = useEntityList(getAllGenres, "No se pudieron cargar los géneros.");

    if (loading) return <p className="msg-loading">Cargando películas...</p>;

    return (
        <section className="dashboard">
            <h1 className="section-title">🎬 Películas</h1>
            {error && <p className="msg-error">{error}</p>}
            <NewMovie onAddMovie={handleAdd} />
            {movies.length === 0 ? <p className="msg-empty">No hay películas cargadas</p> : null}
            <MovieContainer
                movies={movies}
                genres={genres}
                onDeleteMovie={handleDelete}
                onEditMovie={handleUpdate}
            />
        </section>
    );
};

export default Dashboard;

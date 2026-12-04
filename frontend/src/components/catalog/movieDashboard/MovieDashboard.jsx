import { Film } from "react-bootstrap-icons";
import { getAllGenres } from "../../../api/genreApi";
import { addMovie, deleteMovie, getAllMovies, updateMovie } from "../../../api/movieApi";
import { getAllScreens } from "../../../api/screenApi";
import { useEntityCrud } from "../../../hooks/useEntityCrud";
import { useEntityList } from "../../../hooks/useEntityList";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import MovieContainer from "../movieContainer/MovieContainer";
import NewMovie from "../newMovie/NewMovie";

const MovieDashboard = () => {
    const {
        list: movies,
        loading: isLoading,
        refreshing: isRefreshing,
        error,
        reload,
        handleAdd,
        handleUpdate,
        handleDelete,
    } = useEntityCrud({
        fetchAll: getAllMovies,
        addFn: addMovie,
        updateFn: updateMovie,
        deleteFn: deleteMovie,
        messages: {
            fetchError: "No se pudieron cargar las películas.",
            addSuccess: "Película creada correctamente",
            updateSuccess: "Película actualizada correctamente",
            deleteSuccess: "Película eliminada",
        },
    });
    const { list: genres } = useEntityList(getAllGenres, "No se pudieron cargar los géneros.");
    const { list: screens } = useEntityList(getAllScreens, "No se pudieron cargar las salas.");

    const renderMovies = () => {
        if (isLoading || isRefreshing) return <LoadingState message="Cargando películas..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (movies.length === 0) {
            return <EmptyState title="Todavía no hay películas.">Creá la primera con el formulario de arriba.</EmptyState>;
        }
        return (
            <MovieContainer
                movies={movies}
                genres={genres}
                screens={screens}
                onEdit={handleUpdate}
                onDelete={handleDelete} />
        );
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <Film className="me-2" aria-hidden="true" />
                Películas
            </h1>
            <NewMovie genres={genres} onAddMovie={handleAdd} />
            {renderMovies()}
        </section>
    );
};

export default MovieDashboard;

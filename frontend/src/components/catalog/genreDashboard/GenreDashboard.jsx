import { Tags } from "react-bootstrap-icons";
import { addGenre, deleteGenre, getAllGenres, updateGenre } from "../../../api/genreApi";
import { getAllMovies } from "../../../api/movieApi";
import { useEntityCrud } from "../../../hooks/useEntityCrud";
import { useEntityList } from "../../../hooks/useEntityList";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import GenreContainer from "../genreContainer/GenreContainer";
import NewGenre from "../newGenre/NewGenre";
import { countMoviesByGenre } from "./GenreDashboard.helpers";

const GenreDashboard = () => {
    const {
        list: genres,
        loading: isLoading,
        refreshing: isRefreshing,
        error,
        reload,
        handleAdd,
        handleUpdate,
        handleDelete,
    } = useEntityCrud({
        fetchAll: getAllGenres,
        addFn: addGenre,
        updateFn: updateGenre,
        deleteFn: deleteGenre,
        messages: {
            fetchError: "No se pudieron cargar los géneros.",
            addSuccess: "Género creado correctamente",
            updateSuccess: "Género actualizado correctamente",
            deleteSuccess: "Género eliminado",
        },
    });
    const { list: movies } = useEntityList(getAllMovies, "No se pudieron cargar las películas de cada género.");

    const movieCounts = countMoviesByGenre(movies);

    const renderGenres = () => {
        if (isLoading || isRefreshing) return <LoadingState message="Cargando géneros..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (genres.length === 0) {
            return <EmptyState title="Todavía no hay géneros.">Creá el primero con el formulario de arriba.</EmptyState>;
        }
        return <GenreContainer genres={genres} movieCounts={movieCounts} onEdit={handleUpdate} onDelete={handleDelete} />;
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <Tags className="me-2" aria-hidden="true" />
                Géneros
            </h1>
            <NewGenre onAddGenre={handleAdd} />
            {renderGenres()}
        </section>
    );
};

export default GenreDashboard;

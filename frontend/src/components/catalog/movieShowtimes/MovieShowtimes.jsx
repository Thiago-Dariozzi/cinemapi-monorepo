import { useState } from "react";
import { Button, Spinner } from "react-bootstrap";
import { ChevronDown, ChevronUp, Clock, PlusLg } from "react-bootstrap-icons";
import { useMovieShowtimes } from "../../../hooks/useMovieShowtimes";
import ErrorState from "../../ui/errorState/ErrorState";
import ShowtimeForm from "../showtimeForm/ShowtimeForm";
import ShowtimeList from "../showtimeList/ShowtimeList";

const MovieShowtimes = ({ movieId, movieDurationMinutes, movieSuggestedPrice, screens, movies }) => {
    const { showtimes, isLoading, error, reload, handleAdd, handleDelete } = useMovieShowtimes(movieId);
    const [isListOpen, setIsListOpen] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const toggleLabel = isListOpen
        ? "Ocultar funciones"
        : `Ver funciones${isLoading || error ? "" : ` (${showtimes.length})`}`;
    const ToggleIcon = isListOpen ? ChevronUp : ChevronDown;

    const handleToggleList = () => setIsListOpen((prevIsListOpen) => !prevIsListOpen);

    const handleOpenForm = () => setIsFormOpen(true);

    const handleCloseForm = () => setIsFormOpen(false);

    const handleAddShowtime = async (showtime) => {
        await handleAdd(showtime);
        setIsFormOpen(false);
    };

    const renderShowtimes = () => {
        if (isLoading) {
            return (
                <p className="text-secondary small" role="status">
                    <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
                    Cargando funciones...
                </p>
            );
        }
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (showtimes.length === 0) {
            return <p className="text-secondary small">Todavía no hay funciones para esta película.</p>;
        }
        return <ShowtimeList showtimes={showtimes} screens={screens} onDelete={handleDelete} />;
    };

    return (
        <div className="border-top border-secondary mt-3 pt-3">
            <h3 className="h6 text-warning">
                <Clock className="me-2" aria-hidden="true" />
                Funciones
            </h3>
            <div className="d-flex flex-wrap gap-2 mb-2">
                <Button variant="outline-warning" size="sm" className="border border-warning" aria-expanded={isListOpen} onClick={handleToggleList}>
                    <ToggleIcon className="me-1" aria-hidden="true" />
                    {toggleLabel}
                </Button>
                {!isFormOpen && (
                    <Button variant="warning" size="sm" onClick={handleOpenForm}>
                        <PlusLg className="me-1" aria-hidden="true" />
                        Agregar función
                    </Button>
                )}
            </div>
            {isListOpen && renderShowtimes()}
            {isFormOpen && (
                <ShowtimeForm
                    movieId={movieId}
                    movieDurationMinutes={movieDurationMinutes}
                    movieSuggestedPrice={movieSuggestedPrice}
                    screens={screens}
                    movies={movies}
                    onAdd={handleAddShowtime}
                    onCancel={handleCloseForm} />
            )}
        </div>
    );
};

export default MovieShowtimes;

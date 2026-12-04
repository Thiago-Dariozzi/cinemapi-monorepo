import { useCallback } from "react";
import { Alert, Button, Col, Row } from "react-bootstrap";
import { useSearchParams } from "react-router";
import { getActiveMovies } from "../../../api/movieApi";
import { getAllGenres } from "../../../api/genreApi";
import { useAsyncData } from "../../../hooks/useAsyncData";
import { nextDateKeys } from "../../../utils/dates";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import BillboardFilters from "../billboardFilters/BillboardFilters";
import PosterCard from "../posterCard/PosterCard";

const DAYS_AHEAD = 7;

const BillboardPage = () => {
    const [params, setParams] = useSearchParams();
    const today = new Date();
    const dateKeys = nextDateKeys(DAYS_AHEAD, today);
    const dateParam = params.get("fecha") ?? "";
    const genreId = params.get("genero") ?? "";
    const date = dateKeys.includes(dateParam) ? dateParam : "";
    const hasFilters = Boolean(genreId || date);

    const fetchMovies = useCallback(() => getActiveMovies({ genreId, date }), [genreId, date]);
    const movies = useAsyncData(fetchMovies, "No pudimos cargar la cartelera.");
    const genres = useAsyncData(getAllGenres, "No pudimos cargar los géneros.");
    const genreList = genres.data ?? [];

    const updateFilter = (key, value) => {
        const nextParams = new URLSearchParams(params);
        if (value) nextParams.set(key, value);
        else nextParams.delete(key);
        setParams(nextParams);
    };

    const handleGenreChange = (value) => updateFilter("genero", value);

    const handleDateChange = (value) => updateFilter("fecha", value);

    const handleClearFilters = () => setParams(new URLSearchParams());

    const genreNameOf = (id) => genreList.find((genre) => genre.id === id)?.name;

    const detailPathOf = (movieId) => `/cartelera/${movieId}${date ? `?dia=${date}` : ""}`;

    const renderMovies = () => {
        if (movies.loading) return <LoadingState message="Cargando la cartelera..." />;
        if (movies.error) return <ErrorState message={movies.error} onRetry={movies.reload} />;
        if (movies.data.length === 0) {
            return (
                <EmptyState title={hasFilters ? "No hay películas con esos filtros." : "Todavía no hay películas en cartelera."}>
                    {hasFilters && (
                        <Button variant="outline-warning" className="border border-warning" onClick={handleClearFilters}>
                            Ver toda la cartelera
                        </Button>
                    )}
                </EmptyState>
            );
        }
        return (
            <Row xs={2} md={3} lg={4} xl={5} className="g-3 g-md-4">
                {movies.data.map((movie) => (
                    <Col key={movie.id}>
                        <PosterCard movie={movie} genreName={genreNameOf(movie.genreId)} detailPath={detailPathOf(movie.id)} />
                    </Col>
                ))}
            </Row>
        );
    };

    return (
        <section>
            <header className="pt-4">
                <p className="text-warning text-uppercase small fw-semibold mb-1">En cartelera</p>
                <h1 className="display-5 fw-bold mb-2">¿Qué vas a ver hoy?</h1>
                <p className="text-secondary mb-0">Elegí la película, el día y la función. Reservás tus butacas en un par de clics.</p>
            </header>

            <BillboardFilters
                genres={genreList}
                dateKeys={dateKeys}
                today={today}
                genreId={genreId}
                date={date}
                onGenreChange={handleGenreChange}
                onDateChange={handleDateChange} />
            {genres.error && (
                <Alert variant="warning" className="small py-2" data-bs-theme="dark">
                    {genres.error} Podés seguir viendo la cartelera sin filtrar por género.
                </Alert>
            )}

            {renderMovies()}
        </section>
    );
};

export default BillboardPage;

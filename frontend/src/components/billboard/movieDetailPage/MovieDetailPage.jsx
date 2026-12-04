import { useCallback, useContext } from "react";
import { Badge, Col, Row } from "react-bootstrap";
import { ArrowLeft, CalendarEvent, Clock } from "react-bootstrap-icons";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { getMovieById, getMovieSchedule } from "../../../api/movieApi";
import { getAllGenres } from "../../../api/genreApi";
import { ROLES, isStaff } from "../../../auth/roles";
import { useAsyncData } from "../../../hooks/useAsyncData";
import { formatDuration, formatReleaseDate } from "../../../utils/dates";
import { AuthContext } from "../../services/auth/auth.context";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import MoviePoster from "../moviePoster/MoviePoster";
import MovieSchedule from "../movieSchedule/MovieSchedule";

const LOGIN_NOTICE = "Ingresá o creá tu cuenta para comprar entradas. Después volvés a esta película.";

const MovieDetailPage = () => {
    const { movieId } = useParams();
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const today = new Date();
    const selectedDate = params.get("dia");

    const fetchMovie = useCallback(() => getMovieById(movieId), [movieId]);
    const fetchSchedule = useCallback(() => getMovieSchedule(movieId), [movieId]);
    const movie = useAsyncData(fetchMovie, "No pudimos cargar la película.");
    const schedule = useAsyncData(fetchSchedule, "No pudimos cargar los horarios.");
    const genres = useAsyncData(getAllGenres, "No pudimos cargar los géneros.");

    const handleSelectDate = (date) => setParams({ dia: date }, { replace: true });

    const handleBuy = (showtime, date) => {
        if (!user) {
            navigate("/login", { state: { from: `/cartelera/${movieId}?dia=${date}`, notice: LOGIN_NOTICE } });
            return;
        }
        navigate(`/panel/funciones/${showtime.id}/comprar`);
    };

    const backLink = (
        <Link to="/cartelera" className="link-warning d-inline-flex align-items-center gap-1 mt-3">
            <ArrowLeft aria-hidden="true" />
            Volver a la cartelera
        </Link>
    );

    if (movie.loading) return <LoadingState message="Cargando la película..." />;
    if (movie.error) {
        return (
            <section>
                {backLink}
                {movie.errorStatus === 404
                    ? <EmptyState title="No encontramos esa película. Puede que ya no esté en cartelera." />
                    : <ErrorState message={movie.error} onRetry={movie.reload} />}
            </section>
        );
    }

    const { title, imageUrl, genreId, durationMinutes, releaseDate, synopsis, isShowing } = movie.data;
    const genreName = (genres.data ?? []).find((genre) => genre.id === genreId)?.name;
    const releaseDateLabel = formatReleaseDate(releaseDate);

    return (
        <article>
            {backLink}

            <Row className="g-4 my-2">
                <Col xs={12} md="auto">
                    <MoviePoster src={imageUrl} title={title} className="movie-detail__poster mx-auto rounded shadow" />
                </Col>
                <Col>
                    <h1 className="display-6 fw-bold mb-3">{title}</h1>
                    <div className="d-flex flex-wrap align-items-center gap-3 mb-3 text-secondary">
                        {genreName && <Badge bg="warning" text="dark">{genreName}</Badge>}
                        <span>
                            <Clock className="me-1" aria-hidden="true" />
                            {formatDuration(durationMinutes)}
                        </span>
                        {releaseDateLabel && (
                            <span>
                                <CalendarEvent className="me-1" aria-hidden="true" />
                                Estreno: {releaseDateLabel}
                            </span>
                        )}
                    </div>
                    <p className="lh-lg mb-0">{synopsis || "Sin sinopsis disponible."}</p>
                </Col>
            </Row>

            <section className="border-top border-secondary pt-3 mt-4" aria-labelledby="movie-schedule-title">
                <h2 id="movie-schedule-title" className="h4 text-warning">Horarios</h2>
                <MovieSchedule
                    isShowing={isShowing}
                    schedule={schedule}
                    today={today}
                    selectedDate={selectedDate}
                    canBuy={!user || user.role === ROLES.client}
                    isStaffUser={Boolean(user && isStaff(user.role))}
                    onSelectDate={handleSelectDate}
                    onBuy={handleBuy} />
            </section>
        </article>
    );
};

export default MovieDetailPage;

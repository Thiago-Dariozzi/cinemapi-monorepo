import { Badge, Card } from "react-bootstrap";
import { CashCoin, CheckCircleFill, Clock, Tags } from "react-bootstrap-icons";
import MoviePoster from "../../billboard/moviePoster/MoviePoster";
import MovieShowtimes from "../movieShowtimes/MovieShowtimes";
import EntityCard from "../../ui/entityCard/EntityCard";
import { movieConfirmDeleteMessage, movieFields } from "../movieFields";
import { genreNameOf, suggestedPriceLabel, toDateInputValue } from "./MovieCard.helpers";

const renderMovieView = ({ title, synopsis, durationMinutes, genreName, imageUrl, suggestedPrice, isShowing }) => {
    const priceLabel = suggestedPriceLabel(suggestedPrice);

    return (
        <>
            <div className="movie-card__poster mb-3 rounded overflow-hidden">
                <MoviePoster src={imageUrl} title={title} className="h-100" />
            </div>
            <Card.Title as="h2" className="h4 text-warning">{title}</Card.Title>
            <Card.Text className="text-secondary mb-1">
                <span className="me-3">
                    <Tags className="me-2" aria-hidden="true" />
                    {genreName}
                </span>
                <span>
                    <Clock className="me-2" aria-hidden="true" />
                    {durationMinutes} min
                </span>
            </Card.Text>
            {priceLabel && (
                <Card.Text className="text-secondary mb-1">
                    <CashCoin className="me-2" aria-hidden="true" />
                    {priceLabel}
                </Card.Text>
            )}
            {synopsis && <Card.Text className="mt-2">{synopsis}</Card.Text>}
            {isShowing ? (
                <Badge bg="success">
                    <CheckCircleFill className="me-1" aria-hidden="true" />
                    En cartelera
                </Badge>
            ) : (
                <Badge bg="secondary">Fuera de cartelera</Badge>
            )}
        </>
    );
};

const MovieCard = ({
    id,
    title,
    synopsis,
    durationMinutes,
    genreId,
    imageUrl,
    releaseDate,
    suggestedPrice,
    isShowing,
    genres,
    screens,
    movies,
    onEdit,
    onDelete,
}) => (
    <EntityCard
        id={id}
        values={{
            title,
            synopsis: synopsis ?? "",
            durationMinutes,
            genreId,
            imageUrl: imageUrl ?? "",
            releaseDate: toDateInputValue(releaseDate),
            suggestedPrice: suggestedPrice ?? "",
            isShowing,
        }}
        fields={movieFields}
        optionsSources={{ genres }}
        viewExtra={{ genreName: genreNameOf(genres, genreId) }}
        renderView={renderMovieView}
        confirmDeleteMessage={movieConfirmDeleteMessage(title)}
        onEdit={onEdit}
        onDelete={onDelete}>
        <MovieShowtimes
            movieId={id}
            movieDurationMinutes={Number(durationMinutes)}
            movieSuggestedPrice={suggestedPrice}
            screens={screens}
            movies={movies} />
    </EntityCard>
);

export default MovieCard;

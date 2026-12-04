import EntityGrid from "../../ui/entityGrid/EntityGrid";
import MovieCard from "../movieCard/MovieCard";

const MovieContainer = ({ movies, genres, screens, onEdit, onDelete }) => {
    const renderMovie = (movie) => (
        <MovieCard
            id={movie.id}
            title={movie.title}
            synopsis={movie.synopsis}
            durationMinutes={movie.durationMinutes}
            genreId={movie.genreId}
            imageUrl={movie.imageUrl}
            releaseDate={movie.releaseDate}
            suggestedPrice={movie.suggestedPrice}
            isShowing={movie.isShowing}
            genres={genres}
            screens={screens}
            movies={movies}
            onEdit={onEdit}
            onDelete={onDelete} />
    );

    return <EntityGrid items={movies} renderItem={renderMovie} />;
};

export default MovieContainer;

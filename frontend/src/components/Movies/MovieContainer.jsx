import EntityGrid from "../ui/entityGrid/EntityGrid";
import MovieCard from "./MovieCard";

const MovieContainer = ({ movies, genres = [], onDeleteMovie, onEditMovie }) => (
    <EntityGrid
        items={movies}
        renderItem={(movie) => (
            <MovieCard
                id={movie.id}
                title={movie.title}
                synopsis={movie.synopsis}
                durationMinutes={movie.durationMinutes}
                genreId={movie.genreId}
                genres={genres}
                imageUrl={movie.imageUrl}
                releaseDate={movie.releaseDate}
                suggestedPrice={movie.suggestedPrice}
                isShowing={movie.isShowing}
                onDelete={onDeleteMovie}
                onEdit={onEditMovie}
            />
        )}
    />
);

export default MovieContainer;

import EntityGrid from "../ui/entityGrid/EntityGrid";
import GenreCard from "./GenreCard";

const GenreContainer = ({ genres, movieCounts, onEdit, onDelete }) => (
    <EntityGrid
        items={genres}
        renderItem={(genre) => (
            <GenreCard
                id={genre.id}
                name={genre.name}
                movieCount={movieCounts[genre.id] ?? 0}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        )}
    />
);

export default GenreContainer;

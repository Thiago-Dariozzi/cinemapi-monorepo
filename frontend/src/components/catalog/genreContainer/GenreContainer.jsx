import EntityGrid from "../../ui/entityGrid/EntityGrid";
import GenreCard from "../genreCard/GenreCard";

const GenreContainer = ({ genres, movieCounts, onEdit, onDelete }) => {
    const renderGenre = (genre) => (
        <GenreCard
            id={genre.id}
            name={genre.name}
            movieCount={movieCounts[genre.id] ?? 0}
            onEdit={onEdit}
            onDelete={onDelete} />
    );

    return <EntityGrid items={genres} renderItem={renderGenre} />;
};

export default GenreContainer;

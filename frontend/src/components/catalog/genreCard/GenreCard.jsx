import { Card } from "react-bootstrap";
import { Film } from "react-bootstrap-icons";
import EntityCard from "../../ui/entityCard/EntityCard";
import { genreConfirmDeleteMessage, genreFields } from "../genreFields";

const movieCountLabel = (movieCount) => `${movieCount} ${movieCount === 1 ? "película" : "películas"}`;

const renderGenreView = ({ name, movieCount }) => (
    <>
        <Card.Title as="h2" className="h4 text-warning">{name}</Card.Title>
        <Card.Text className="text-secondary">
            <Film className="me-2" aria-hidden="true" />
            {movieCountLabel(movieCount)}
        </Card.Text>
    </>
);

const GenreCard = ({ id, name, movieCount, onEdit, onDelete }) => (
    <EntityCard
        id={id}
        values={{ name }}
        fields={genreFields}
        viewExtra={{ movieCount }}
        renderView={renderGenreView}
        confirmDeleteMessage={genreConfirmDeleteMessage(name)}
        onEdit={onEdit}
        onDelete={onDelete} />
);

export default GenreCard;

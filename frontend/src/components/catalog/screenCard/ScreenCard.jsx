import { Card } from "react-bootstrap";
import { Grid3x3Gap } from "react-bootstrap-icons";
import EntityCard from "../../ui/entityCard/EntityCard";
import { screenConfirmDeleteMessage, screenFields } from "../screenFields";
import { screenLayoutLabel } from "./ScreenCard.helpers";

const renderScreenView = ({ name, rows, seatsPerRow }) => (
    <>
        <Card.Title as="h2" className="h4 text-warning">{name}</Card.Title>
        <Card.Text className="text-secondary">
            <Grid3x3Gap className="me-2" aria-hidden="true" />
            {screenLayoutLabel(rows, seatsPerRow)}
        </Card.Text>
    </>
);

const ScreenCard = ({ id, name, rows, seatsPerRow, onEdit, onDelete }) => (
    <EntityCard
        id={id}
        values={{ name, rows, seatsPerRow }}
        fields={screenFields}
        renderView={renderScreenView}
        confirmDeleteMessage={screenConfirmDeleteMessage(name)}
        onEdit={onEdit}
        onDelete={onDelete} />
);

export default ScreenCard;

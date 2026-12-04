import { Badge, Card } from "react-bootstrap";
import { CheckCircleFill, Percent } from "react-bootstrap-icons";
import EntityCard from "../../ui/entityCard/EntityCard";
import { feeConfirmDeleteMessage, feeFields } from "../feeFields";
import { feeDescription } from "./FeeCard.helpers";

const renderFeeView = ({ name, percentage, fixedAmount, isCurrent }) => (
    <>
        <Card.Title as="h2" className="h4 text-warning">{name}</Card.Title>
        <Card.Text className="text-secondary">
            <Percent className="me-2" aria-hidden="true" />
            {feeDescription(percentage, fixedAmount)}
        </Card.Text>
        {isCurrent ? (
            <Badge bg="success">
                <CheckCircleFill className="me-1" aria-hidden="true" />
                Vigente
            </Badge>
        ) : (
            <Badge bg="secondary">No vigente</Badge>
        )}
    </>
);

const FeeCard = ({ id, name, percentage, fixedAmount, isCurrent, onEdit, onDelete }) => (
    <EntityCard
        id={id}
        values={{ name, percentage, fixedAmount, isCurrent }}
        fields={feeFields}
        renderView={renderFeeView}
        confirmDeleteMessage={feeConfirmDeleteMessage(name)}
        onEdit={onEdit}
        onDelete={onDelete} />
);

export default FeeCard;

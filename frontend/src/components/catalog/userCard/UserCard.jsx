import { Badge, Card } from "react-bootstrap";
import { CheckCircleFill, Envelope } from "react-bootstrap-icons";
import EntityCard from "../../ui/entityCard/EntityCard";
import { editUserFields, userConfirmDeleteMessage, userConfirmRestoreMessage } from "../userFields";

const renderUserView = ({ name, email, isActive }) => (
    <>
        <Card.Title as="h2" className="h4 text-warning">{name}</Card.Title>
        <Card.Text className="text-secondary text-break">
            <Envelope className="me-2" aria-hidden="true" />
            {email}
        </Card.Text>
        {isActive ? (
            <Badge bg="success">
                <CheckCircleFill className="me-1" aria-hidden="true" />
                Activo
            </Badge>
        ) : (
            <Badge bg="secondary">Dado de baja</Badge>
        )}
    </>
);

const UserCard = ({ id, name, email, role, isActive, onEdit, onDelete, onRestore }) => (
    <EntityCard
        id={id}
        values={{ name, email }}
        fields={editUserFields}
        payloadExtra={{ role }}
        viewExtra={{ isActive }}
        renderView={renderUserView}
        confirmDeleteMessage={userConfirmDeleteMessage(name)}
        deleteLabel="Dar de baja"
        deleteConfirmTitle="¿Desea darlo de baja?"
        deleteConfirmLabel="Sí, dar de baja"
        restoreConfirmMessage={userConfirmRestoreMessage(name)}
        onEdit={isActive ? onEdit : undefined}
        onDelete={isActive ? onDelete : undefined}
        onRestore={isActive ? undefined : onRestore} />
);

export default UserCard;

import { useRef, useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import ConfirmModal from "../confirmModal/ConfirmModal";
import FieldInput from "../fieldInput/FieldInput";
import { computeErrors, firstInvalidField } from "../fieldInput/FieldInput.helpers";

const EntityCard = ({
    id,
    values,
    fields,
    payloadExtra = {},
    viewExtra = {},
    renderView,
    confirmDeleteMessage,
    deleteLabel = "Eliminar",
    deleteConfirmTitle = "¿Desea eliminarlo?",
    deleteConfirmLabel = "Sí, deseo eliminarlo",
    restoreLabel = "Reactivar",
    restoreConfirmTitle = "¿Desea reactivarlo?",
    restoreConfirmMessage,
    restoreConfirmLabel = "Sí, reactivar",
    onEdit,
    onDelete,
    onRestore
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState(values);
    const [touched, setTouched] = useState({});
    const [saveError, setSaveError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [actionError, setActionError] = useState(null);
    const [pendingAction, setPendingAction] = useState("delete");
    const [showConfirm, setShowConfirm] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const fieldRefs = useRef({});

    const errors = computeErrors(fields, form);

    const confirmations = {
        delete: {
            title: deleteConfirmTitle,
            message: confirmDeleteMessage,
            confirmLabel: deleteConfirmLabel,
            action: onDelete,
            errorMessage: "Error al eliminar"
        },
        restore: {
            title: restoreConfirmTitle,
            message: restoreConfirmMessage,
            confirmLabel: restoreConfirmLabel,
            action: onRestore,
            errorMessage: "Error al reactivar"
        }
    };
    const confirmation = pendingAction === "restore" ? confirmations.restore : confirmations.delete;

    const handleChange = (key, value) => {
        setForm((prevForm) => ({ ...prevForm, [key]: value }));
    };

    const handleBlur = (key) => {
        setTouched((prevTouched) => ({ ...prevTouched, [key]: true }));
    };

    const registerField = (key) => (element) => {
        fieldRefs.current[key] = element;
    };

    const handleStartEdit = () => {
        setForm(values);
        setTouched({});
        setSaveError(null);
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setSaveError(null);
    };

    const handleSave = async (event) => {
        event.preventDefault();
        setSaveError(null);

        const invalidField = firstInvalidField(fields, errors);
        if (invalidField) {
            setTouched(Object.fromEntries(fields.map((field) => [field.key, true])));
            fieldRefs.current[invalidField.key]?.focus();
            return;
        }

        setIsSaving(true);
        try {
            await onEdit(id, { ...form, ...payloadExtra, id });
            setIsEditing(false);
        } catch (error) {
            setSaveError(error?.message || "Error al actualizar");
        } finally {
            setIsSaving(false);
        }
    };

    const handleEditButtonMouseDown = (event) => {
        event.preventDefault();
    };

    const handleDeleteClick = () => {
        setActionError(null);
        setPendingAction("delete");
        setShowConfirm(true);
    };

    const handleRestoreClick = () => {
        setActionError(null);
        setPendingAction("restore");
        setShowConfirm(true);
    };

    const handleCancelConfirm = () => {
        setShowConfirm(false);
    };

    const handleConfirm = async () => {
        setIsProcessing(true);
        try {
            await confirmation.action(id);
        } catch (error) {
            setActionError(error?.message || confirmation.errorMessage);
        } finally {
            setIsProcessing(false);
            setShowConfirm(false);
        }
    };

    const editContent = (
        <Form noValidate onSubmit={handleSave}>
            {saveError && <p className="text-danger small">{saveError}</p>}
            {fields.map((field) => (
                <FieldInput
                    key={field.key}
                    ref={registerField(field.key)}
                    field={field}
                    value={form[field.key]}
                    touched={touched[field.key]}
                    error={errors[field.key]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    compact />
            ))}
            <div className="d-flex gap-2 mt-2">
                <Button type="submit" variant="success" size="sm" disabled={isSaving} onMouseDown={handleEditButtonMouseDown}>
                    Guardar
                </Button>
                <Button variant="secondary" size="sm" onClick={handleCancelEdit} disabled={isSaving} onMouseDown={handleEditButtonMouseDown}>
                    Cancelar
                </Button>
            </div>
        </Form>
    );

    const viewContent = (
        <>
            {renderView({ ...values, ...viewExtra })}
            {actionError && <p className="text-danger small">{actionError}</p>}
            <div className="d-flex flex-wrap gap-2 mt-2">
                {onEdit && (
                    <Button variant="warning" size="sm" onClick={handleStartEdit}>
                        Editar
                    </Button>
                )}
                {onDelete && (
                    <Button variant="outline-danger" size="sm" className="border border-danger" onClick={handleDeleteClick} disabled={isProcessing}>
                        {deleteLabel}
                    </Button>
                )}
                {onRestore && (
                    <Button variant="outline-success" size="sm" className="border border-success" onClick={handleRestoreClick} disabled={isProcessing}>
                        {restoreLabel}
                    </Button>
                )}
            </div>
        </>
    );

    return (
        <Card className="h-100 shadow-sm" data-bs-theme="dark">
            <Card.Body>
                {isEditing ? editContent : viewContent}
            </Card.Body>
            <ConfirmModal
                show={showConfirm}
                title={confirmation.title}
                message={confirmation.message}
                confirmLabel={confirmation.confirmLabel}
                isProcessing={isProcessing}
                onConfirm={handleConfirm}
                onCancel={handleCancelConfirm} />
        </Card>
    );
};

export default EntityCard;

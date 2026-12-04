import { useRef, useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import ConfirmModal from "../confirmModal/ConfirmModal";
import FieldInput from "../fieldInput/FieldInput";
import { errorToast } from "../notifications";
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
    optionsSources = {},
    children,
    onEdit,
    onDelete,
    onRestore
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState(values);
    const [touched, setTouched] = useState({});
    const [isSaving, setIsSaving] = useState(false);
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
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
    };

    const handleSave = async (event) => {
        event.preventDefault();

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
            errorToast(error?.message || "Error al actualizar");
        } finally {
            setIsSaving(false);
        }
    };

    const handleEditButtonMouseDown = (event) => {
        event.preventDefault();
    };

    const handleDeleteClick = () => {
        setPendingAction("delete");
        setShowConfirm(true);
    };

    const handleRestoreClick = () => {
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
            errorToast(error?.message || confirmation.errorMessage);
        } finally {
            setIsProcessing(false);
            setShowConfirm(false);
        }
    };

    const editContent = (
        <Form noValidate onSubmit={handleSave}>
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
                    optionsSources={optionsSources}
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
            {children}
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

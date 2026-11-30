import { Button, Modal, Spinner } from "react-bootstrap";

const ConfirmModal = ({
    show,
    title = "¿Desea eliminarlo?",
    message,
    confirmLabel = "Sí, deseo eliminarlo",
    cancelLabel = "Cancelar",
    onConfirm,
    onCancel,
    isProcessing = false
}) => {
    const handleHide = () => {
        if (!isProcessing) {
            onCancel();
        }
    };

    return (
        <Modal
            show={show}
            onHide={handleHide}
            backdrop={isProcessing ? "static" : true}
            keyboard={!isProcessing}
            centered>
            <Modal.Header closeButton={!isProcessing}>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            {message && <Modal.Body>{message}</Modal.Body>}
            <Modal.Footer>
                <Button variant="secondary" onClick={onCancel} disabled={isProcessing}>
                    {cancelLabel}
                </Button>
                <Button variant="danger" onClick={onConfirm} disabled={isProcessing}>
                    {isProcessing && <Spinner as="span" animation="border" size="sm" className="me-2" aria-hidden="true" />}
                    {confirmLabel}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ConfirmModal;

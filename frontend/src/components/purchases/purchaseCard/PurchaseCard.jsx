import { useState } from "react";
import { Badge, Button, Card } from "react-bootstrap";
import { Calendar3, Display, Person, TicketPerforated } from "react-bootstrap-icons";
import { formatShowtime } from "../../../utils/formatShowtime";
import { seatLabel } from "../../../utils/seats";
import ConfirmModal from "../../ui/confirmModal/ConfirmModal";
import { errorToast } from "../../ui/notifications";
import PurchaseTotals from "../purchaseTotals/PurchaseTotals";

const STATUSES = {
    Confirmed: { label: "Confirmada", bg: "success" },
    Cancelled: { label: "Cancelada", bg: "secondary" },
};

const PurchaseCard = ({ purchase, showCustomer = false, cancelHint, onCancel }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);

    const isConfirmed = purchase.status === "Confirmed";
    const status = STATUSES[purchase.status] ?? { label: purchase.status, bg: "secondary" };

    const handleCancelClick = () => {
        setShowConfirm(true);
    };

    const handleCloseConfirm = () => {
        setShowConfirm(false);
    };

    const handleConfirmCancel = async () => {
        setIsCancelling(true);
        try {
            await onCancel(purchase.id);
            setShowConfirm(false);
        } catch (error) {
            errorToast(error.message);
        } finally {
            setIsCancelling(false);
        }
    };

    return (
        <Card className={`h-100 shadow-sm ${isConfirmed ? "" : "opacity-75"}`} data-bs-theme="dark">
            <Card.Body>
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <Card.Title as="h2" className="h5 mb-0">{purchase.movieTitle}</Card.Title>
                    <Badge bg={status.bg}>{status.label}</Badge>
                </div>
                <ul className="list-unstyled small mb-2">
                    <li><Calendar3 className="me-2" aria-hidden="true" />{formatShowtime(purchase.startTime)}</li>
                    <li><Display className="me-2" aria-hidden="true" />{purchase.screenName}</li>
                    <li><TicketPerforated className="me-2" aria-hidden="true" />{purchase.tickets.map(seatLabel).join(", ")}</li>
                    {showCustomer && <li><Person className="me-2" aria-hidden="true" />{purchase.userName} · {purchase.userEmail}</li>}
                    <li className="text-secondary">Comprada el {formatShowtime(purchase.createdAt)}</li>
                </ul>

                <PurchaseTotals subtotal={purchase.subtotal} feeAmount={purchase.feeAmount} total={purchase.total} />

                {!isConfirmed && purchase.cancelledAt && (
                    <p className="text-secondary small mb-0">Cancelada el {formatShowtime(purchase.cancelledAt)}</p>
                )}
                {onCancel && purchase.canCancel && (
                    <Button variant="outline-danger" size="sm" className="border border-danger" onClick={handleCancelClick}>
                        Cancelar compra
                    </Button>
                )}
                {isConfirmed && !purchase.canCancel && cancelHint && <p className="text-secondary small mb-0">{cancelHint}</p>}
            </Card.Body>
            <ConfirmModal
                show={showConfirm}
                title="¿Desea cancelar la compra?"
                message="Las butacas quedan libres para que otra persona las compre."
                confirmLabel="Sí, deseo cancelarla"
                cancelLabel="Volver"
                isProcessing={isCancelling}
                onConfirm={handleConfirmCancel}
                onCancel={handleCloseConfirm} />
        </Card>
    );
};

export default PurchaseCard;

import { useState } from "react";
import { Button, ListGroup } from "react-bootstrap";
import { formatShowtime } from "../../../utils/formatShowtime";
import { formatMoney } from "../../../utils/money";
import ConfirmModal from "../../ui/confirmModal/ConfirmModal";
import { errorToast } from "../../ui/notifications";

const ShowtimeList = ({ showtimes, screens, onDelete }) => {
    const [pendingShowtime, setPendingShowtime] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const describeShowtime = (showtime) => {
        const screenName = screens.find((screen) => screen.id === showtime.screenId)?.name ?? "Sala sin nombre";
        return `${screenName} · ${formatShowtime(showtime.startTime)}`;
    };

    const handleCancelDelete = () => setPendingShowtime(null);

    const handleConfirmDelete = async () => {
        setIsProcessing(true);
        try {
            await onDelete(pendingShowtime.id);
        } catch (error) {
            errorToast(error.message);
        } finally {
            setIsProcessing(false);
            setPendingShowtime(null);
        }
    };

    const items = showtimes.map((showtime) => {
        const description = describeShowtime(showtime);
        const handleDeleteClick = () => setPendingShowtime(showtime);

        return (
            <ListGroup.Item
                key={showtime.id}
                className="d-flex justify-content-between align-items-center gap-2 px-0 bg-transparent">
                <span className="small">
                    {description} · {formatMoney(showtime.price)}
                </span>
                <Button
                    variant="outline-danger"
                    size="sm"
                    className="border border-danger"
                    aria-label={`Eliminar la función de ${description}`}
                    onClick={handleDeleteClick}>
                    Eliminar
                </Button>
            </ListGroup.Item>
        );
    });

    return (
        <>
            <ListGroup variant="flush">{items}</ListGroup>
            <ConfirmModal
                show={pendingShowtime !== null}
                title="¿Desea eliminarla?"
                message={pendingShowtime ? `¿Eliminar la función de ${describeShowtime(pendingShowtime)}?` : ""}
                confirmLabel="Sí, deseo eliminarla"
                isProcessing={isProcessing}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete} />
        </>
    );
};

export default ShowtimeList;

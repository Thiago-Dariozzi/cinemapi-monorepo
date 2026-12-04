import { useCallback, useMemo, useState } from "react";
import { Alert, Col, Row } from "react-bootstrap";
import { ArrowLeft, TicketPerforated } from "react-bootstrap-icons";
import { Link, useNavigate } from "react-router";
import { getCurrentFee } from "../../../api/feeApi";
import { createPurchase } from "../../../api/purchaseApi";
import { getSeatMap } from "../../../api/showtimeApi";
import { useAsyncData } from "../../../hooks/useAsyncData";
import { useSeatSelection } from "../../../hooks/useSeatSelection";
import { formatShowtime } from "../../../utils/formatShowtime";
import { seatKey } from "../../../utils/seats";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import { errorToast, successToast } from "../../ui/notifications";
import PurchaseSummary from "../purchaseSummary/PurchaseSummary";
import SeatMap from "../seatMap/SeatMap";

const PurchaseView = ({ showtimeId }) => {
    const navigate = useNavigate();
    const fetchSeatMap = useCallback(() => getSeatMap(showtimeId), [showtimeId]);
    const seatMap = useAsyncData(fetchSeatMap, "No se pudo cargar el mapa de butacas.");
    const fee = useAsyncData(getCurrentFee, "No se pudo obtener el cargo por servicio.");
    const map = seatMap.data;
    const takenKeys = useMemo(() => new Set((map?.takenSeats ?? []).map(seatKey)), [map]);
    const { selected, toggle, maxSeats } = useSeatSelection(takenKeys);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const selectedKeys = new Set(selected.map(seatKey));

    const handleConfirm = async () => {
        setIsSubmitting(true);
        try {
            await createPurchase({ showtimeId, seats: selected });
            successToast("¡Compra confirmada! Tus entradas están en \"Próximas\".");
            navigate("/panel/mis-entradas");
        } catch (error) {
            errorToast(error.message);
            if (error.status === 409) seatMap.reload();
            setIsSubmitting(false);
        }
    };

    if (seatMap.loading) return <LoadingState message="Cargando butacas..." />;
    if (!map) return <ErrorState message={seatMap.error} onRetry={seatMap.reload} />;

    return (
        <section>
            <Link to={`/cartelera/${map.movieId}`} className="link-warning d-inline-flex align-items-center gap-1 mt-3">
                <ArrowLeft aria-hidden="true" />
                Volver a las funciones
            </Link>
            <h1 className="h2 text-warning mt-3 mb-1">
                <TicketPerforated className="me-2" aria-hidden="true" />
                {map.movieTitle}
            </h1>
            <p className="text-secondary">{formatShowtime(map.startTime)} · {map.screenName}</p>

            {!map.isOnSale && (
                <Alert variant="warning" data-bs-theme="dark">Esta función ya no está a la venta.</Alert>
            )}
            {seatMap.error && <ErrorState message={seatMap.error} onRetry={seatMap.reload} />}
            {fee.error && (
                <Alert variant="warning" className="small py-2" data-bs-theme="dark">
                    {fee.error} El total final se calcula al confirmar.
                </Alert>
            )}

            <Row className="g-4 mt-1">
                <Col lg={8}>
                    <SeatMap
                        rows={map.rows}
                        seatsPerRow={map.seatsPerRow}
                        takenKeys={takenKeys}
                        selectedKeys={selectedKeys}
                        isFull={selected.length >= maxSeats}
                        disabled={!map.isOnSale || isSubmitting}
                        onToggle={toggle} />
                </Col>
                <Col lg={4}>
                    <PurchaseSummary
                        seats={selected}
                        price={map.price}
                        fee={fee.data}
                        maxSeats={maxSeats}
                        isSubmitting={isSubmitting}
                        canConfirm={map.isOnSale && selected.length > 0}
                        onConfirm={handleConfirm} />
                </Col>
            </Row>
        </section>
    );
};

export default PurchaseView;

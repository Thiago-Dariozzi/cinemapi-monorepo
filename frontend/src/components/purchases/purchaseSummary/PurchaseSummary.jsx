import { Button, Card } from "react-bootstrap";
import { calculatePurchaseTotals, formatMoney } from "../../../utils/money";
import PurchaseTotals from "../purchaseTotals/PurchaseTotals";
import { describeSeats, feeDescription } from "./PurchaseSummary.helpers";

const PurchaseSummary = ({ seats, price, fee, maxSeats, isSubmitting, canConfirm, onConfirm }) => {
    const totals = calculatePurchaseTotals(price, seats.length, fee);

    return (
        <Card as="aside" className="shadow" data-bs-theme="dark">
            <Card.Body>
                <Card.Title as="h2" className="h5 text-warning">Resumen</Card.Title>
                <p className="fw-bold mb-1">{describeSeats(seats)}</p>
                <p className="small text-secondary">
                    {formatMoney(price)} por entrada · máximo {maxSeats} por compra
                </p>
                <PurchaseTotals {...totals} feeLabel={feeDescription(fee)} />
                <Button variant="warning" size="lg" className="w-100" disabled={!canConfirm || isSubmitting} onClick={onConfirm}>
                    {isSubmitting ? "Confirmando..." : "Confirmar compra"}
                </Button>
            </Card.Body>
        </Card>
    );
};

export default PurchaseSummary;

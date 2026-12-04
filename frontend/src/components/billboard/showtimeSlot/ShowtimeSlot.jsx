import { Badge, Button, Card } from "react-bootstrap";
import { formatTime } from "../../../utils/dates";
import { formatMoney } from "../../../utils/money";
import { seatsLabel } from "./ShowtimeSlot.helpers";

const ShowtimeSlot = ({ showtime, canBuy, onBuy }) => {
    const seats = seatsLabel(showtime);
    const time = formatTime(showtime.startTime);
    const isBuyable = canBuy && showtime.availableSeats > 0;

    const handleClick = () => onBuy(showtime);

    const details = (
        <>
            <span className="d-block fs-4 fw-bold">{time}</span>
            <span className="d-block small">{showtime.screenName}</span>
            <span className="d-block small">{formatMoney(showtime.price)}</span>
            <Badge bg={seats.variant} text={seats.variant === "warning" ? "dark" : undefined} className="mt-1">
                {seats.text}
            </Badge>
        </>
    );

    if (!isBuyable) {
        return (
            <Card body className="h-100 border-secondary" data-bs-theme="dark">
                {details}
            </Card>
        );
    }

    return (
        <Button
            variant="outline-warning"
            className="w-100 h-100 p-3 text-start border border-warning"
            aria-label={`Comprar para las ${time} en ${showtime.screenName}, ${seats.text}`}
            onClick={handleClick}>
            {details}
            <span className="d-block mt-2 small text-uppercase">Comprar</span>
        </Button>
    );
};

export default ShowtimeSlot;

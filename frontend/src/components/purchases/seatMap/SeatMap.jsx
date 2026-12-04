import { Card } from "react-bootstrap";
import { rowLetter, seatKey } from "../../../utils/seats";
import SeatButton from "../seatButton/SeatButton";

const SeatMap = ({ rows, seatsPerRow, takenKeys, selectedKeys, isFull, disabled = false, onToggle }) => {
    const rowNumbers = Array.from({ length: rows }, (_, index) => index + 1);
    const seatNumbers = Array.from({ length: seatsPerRow }, (_, index) => index + 1);

    const seatRows = rowNumbers.map((row) => (
        <div key={row} className="d-flex justify-content-center gap-1 mb-1 seat-map__row" role="group" aria-label={`Fila ${rowLetter(row)}`}>
            <span className="seat-map__row-label text-secondary fw-bold text-center" aria-hidden="true">{rowLetter(row)}</span>
            {seatNumbers.map((number) => {
                const key = seatKey({ row, number });
                const isTaken = takenKeys.has(key);
                const isSelected = selectedKeys.has(key);
                return (
                    <SeatButton
                        key={key}
                        row={row}
                        number={number}
                        isTaken={isTaken}
                        isSelected={isSelected}
                        isDisabled={disabled || isTaken || (isFull && !isSelected)}
                        onToggle={onToggle} />
                );
            })}
        </div>
    ));

    return (
        <Card className="shadow" data-bs-theme="dark">
            <Card.Body role="group" aria-label="Mapa de butacas">
                <div className="seat-map__screen mx-auto mb-4 py-1 small fw-bold text-center text-uppercase" aria-hidden="true">Pantalla</div>
                <div className="overflow-auto pb-2">{seatRows}</div>
                <div className="d-flex justify-content-center flex-wrap gap-4 mt-3 small text-secondary">
                    <span><span className="seat seat--legend" aria-hidden="true" /> Libre</span>
                    <span><span className="seat seat--selected seat--legend" aria-hidden="true" /> Elegida</span>
                    <span><span className="seat seat--taken seat--legend" aria-hidden="true" /> Ocupada</span>
                </div>
            </Card.Body>
        </Card>
    );
};

export default SeatMap;

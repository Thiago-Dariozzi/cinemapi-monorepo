const FEW_SEATS_RATIO = 0.1;

export const seatsLabel = ({ availableSeats, totalSeats }) => {
    if (availableSeats === 0) return { text: "Agotada", variant: "danger" };
    if (availableSeats <= Math.max(1, Math.floor(totalSeats * FEW_SEATS_RATIO))) {
        return { text: `¡Últimas ${availableSeats}!`, variant: "warning" };
    }
    return { text: `${availableSeats} libres`, variant: "success" };
};

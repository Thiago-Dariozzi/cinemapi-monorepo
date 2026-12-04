import { formatMoney } from "../../../utils/money";
import { seatLabel } from "../../../utils/seats";

export const feeDescription = (fee) => {
    if (!fee) return "Cargo por servicio";
    const parts = [];
    if (fee.percentage > 0) parts.push(`${Number(fee.percentage).toLocaleString("es-AR")} %`);
    if (fee.fixedAmount > 0) parts.push(`${formatMoney(fee.fixedAmount)} fijo`);
    return parts.length > 0 ? `${fee.name} (${parts.join(" + ")})` : fee.name;
};

export const describeSeats = (seats) => {
    if (seats.length === 0) return "Elegí tus butacas en el mapa.";
    const noun = seats.length === 1 ? "butaca" : "butacas";
    return `${seats.length} ${noun}: ${seats.map(seatLabel).join(", ")}`;
};

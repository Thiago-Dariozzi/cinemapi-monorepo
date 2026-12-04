export const CLEANING_BUFFER_MINUTES = 15;

const MAX_PRICE = 1_000_000;
const MINUTE_MS = 60_000;
const TIME_FORMAT = { hour: "2-digit", minute: "2-digit" };

const pad = (number) => String(number).padStart(2, "0");

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const startOfToday = () => startOfDay(new Date());

export const toDateOnlyString = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const combineDateAndTime = (date, time) => {
    if (!date || !time) return null;
    const combined = new Date(date);
    combined.setHours(time.getHours(), time.getMinutes(), 0, 0);
    return combined;
};

export const toLocalIsoString = (date) => `${toDateOnlyString(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;

const addMinutes = (date, minutes) => new Date(date.getTime() + minutes * MINUTE_MS);

export const formatRange = ({ start, end }) =>
    `${start.toLocaleTimeString("es-AR", TIME_FORMAT)} a ${end.toLocaleTimeString("es-AR", TIME_FORMAT)}`;

const validateDate = (date, today) => {
    if (!date) return "Elegí una fecha";
    return startOfDay(date) < today ? "No se puede elegir una fecha anterior a hoy" : null;
};

const validatePrice = (price) => {
    if (String(price).trim() === "") return "El precio es obligatorio";
    const value = Number(price);
    return value >= 0 && value <= MAX_PRICE
        ? null
        : `El precio debe estar entre 0 y ${MAX_PRICE.toLocaleString("es-AR")}`;
};

export const validateShowtime = ({ screenId, date, time, price }, today) => ({
    screenId: screenId ? null : "Elegí una sala",
    date: validateDate(date, today),
    time: time ? null : "Elegí la hora de inicio",
    price: validatePrice(price),
});

export const buildOccupiedRanges = (occupied, movies) => occupied.map((showtime) => {
    const movie = movies.find((candidate) => candidate.id === showtime.movieId);
    const start = new Date(showtime.startTime);
    return {
        id: showtime.id,
        start,
        end: addMinutes(start, Number(movie?.durationMinutes ?? 0) + CLEANING_BUFFER_MINUTES),
        title: movie?.title ?? "otra película",
    };
});

export const buildPendingRange = (date, time, durationMinutes) => {
    const start = combineDateAndTime(date, time);
    return start ? { start, end: addMinutes(start, durationMinutes + CLEANING_BUFFER_MINUTES) } : null;
};

export const findConflict = (pendingRange, occupiedRanges) => (pendingRange
    ? occupiedRanges.find((range) => pendingRange.start < range.end && range.start < pendingRange.end) ?? null
    : null);

export const describeOccupancy = ({ isLoading, error, hasTime, conflict, occupiedRanges }) => {
    if (isLoading) return { variant: "secondary", message: "Consultando horarios ocupados..." };
    if (error) {
        return {
            variant: "warning",
            message: `${error.replace(/\.$/, "")}. No se puede verificar si la sala está libre; el servidor lo valida al guardar.`,
        };
    }

    const busy = occupiedRanges.map(formatRange).join(", ");
    if (conflict) return { variant: "danger", message: `Se superpone con "${conflict.title}" (${formatRange(conflict)}).` };
    if (!hasTime) {
        return busy
            ? { variant: "info", message: `Ocupados ese día: ${busy}.` }
            : { variant: "success", message: "Sala libre ese día." };
    }
    return { variant: "success", message: busy ? `Libre. Ocupados ese día: ${busy}.` : "Sala libre ese día." };
};

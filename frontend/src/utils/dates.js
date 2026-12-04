const LOCALE = "es-AR";
const TIME_FORMAT = { hour: "2-digit", minute: "2-digit" };

const pad = (value) => String(value).padStart(2, "0");

export const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const toDateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const toLocalIsoString = (date) => `${toDateKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;

const parseDateKey = (key) => {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day);
};

export const nextDateKeys = (count, from) => Array.from({ length: count }, (_, offset) => toDateKey(addDays(from, offset)));

const daysBetween = (key, today) => Math.round((parseDateKey(key) - startOfDay(today)) / (24 * 60 * 60 * 1000));

export const dayChipLabel = (key, today) => {
    const date = parseDateKey(key);
    const offset = daysBetween(key, today);
    const name = offset === 0 ? "Hoy" : offset === 1 ? "Mañana" : date.toLocaleDateString(LOCALE, { weekday: "short" });
    return { name, date: date.toLocaleDateString(LOCALE, { day: "numeric", month: "short" }) };
};

export const formatLongDate = (key) =>
    parseDateKey(key).toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" });

export const formatReleaseDate = (value) =>
    new Date(value).toLocaleDateString(LOCALE, { day: "numeric", month: "long", year: "numeric" });

export const formatTime = (value) => new Date(value).toLocaleTimeString(LOCALE, TIME_FORMAT);

export const formatShowtime = (value) => {
    const date = new Date(value);
    const day = date.toLocaleDateString(LOCALE, { weekday: "short", day: "2-digit", month: "short" });
    return `${day} · ${date.toLocaleTimeString(LOCALE, TIME_FORMAT)}`;
};

export const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    if (hours === 0) return `${rest} min`;
    return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
};

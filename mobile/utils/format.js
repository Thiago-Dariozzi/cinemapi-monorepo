const moneyFormatter = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });
const dateTimeFormatter = new Intl.DateTimeFormat("es-AR", { dateStyle: "short", timeStyle: "short" });

export const formatMoney = (value) => moneyFormatter.format(Number(value) || 0);

export const formatDateTime = (value) => dateTimeFormatter.format(new Date(value));

export const seatLabel = ({ row, number }) => `${String.fromCharCode(64 + row)}${number}`;

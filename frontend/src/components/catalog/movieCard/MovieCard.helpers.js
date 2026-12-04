import { formatMoney } from "../../../utils/money";

export const toDateInputValue = (value) => (value ? value.slice(0, 10) : "");

export const genreNameOf = (genres, genreId) => genres.find((genre) => genre.id === genreId)?.name ?? "Sin género";

export const suggestedPriceLabel = (suggestedPrice) => (
    suggestedPrice === "" || suggestedPrice == null ? null : `Precio sugerido: ${formatMoney(suggestedPrice)}`
);

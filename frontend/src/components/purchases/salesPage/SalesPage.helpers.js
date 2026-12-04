import { formatMoney } from "../../../utils/money";

const plural = (count, singular, pluralForm) => `${count} ${count === 1 ? singular : pluralForm}`;

export const describeSales = (purchases) => {
    const confirmed = purchases.filter((purchase) => purchase.status === "Confirmed");
    const revenue = confirmed.reduce((sum, purchase) => sum + purchase.total, 0);
    const ticketCount = confirmed.reduce((sum, purchase) => sum + purchase.tickets.length, 0);

    return [
        plural(purchases.length, "compra", "compras"),
        plural(ticketCount, "entrada vendida", "entradas vendidas"),
        `Recaudado: ${formatMoney(revenue)}`,
    ].join(" · ");
};

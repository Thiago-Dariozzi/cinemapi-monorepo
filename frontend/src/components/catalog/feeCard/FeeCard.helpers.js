import { formatMoney } from "../../../utils/money";

export const feeDescription = (percentage, fixedAmount) =>
    `${Number(percentage).toLocaleString("es-AR")} % del subtotal + ${formatMoney(fixedAmount)} por compra`;

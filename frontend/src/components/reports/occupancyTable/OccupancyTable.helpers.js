const FULL_THRESHOLD = 80;
const LOW_THRESHOLD = 30;

export const occupancyVariant = (percentage) => {
    if (percentage >= FULL_THRESHOLD) return "success";
    if (percentage >= LOW_THRESHOLD) return "warning";
    return "danger";
};

export const formatPercentage = (value) => `${value.toLocaleString("es-AR", { maximumFractionDigits: 1 })} %`;

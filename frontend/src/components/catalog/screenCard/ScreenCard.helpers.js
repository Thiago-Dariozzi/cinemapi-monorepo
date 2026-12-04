const plural = (count, singular, pluralWord) => `${count} ${count === 1 ? singular : pluralWord}`;

export const screenLayoutLabel = (rows, seatsPerRow) => {
    const capacity = rows * seatsPerRow;
    return `${plural(rows, "fila", "filas")} × ${plural(seatsPerRow, "butaca", "butacas")} (${plural(capacity, "lugar", "lugares")})`;
};

import { rowLetter } from "../../../utils/seats";

const SeatButton = ({ row, number, isTaken, isSelected, isDisabled, onToggle }) => {
    const label = `Fila ${rowLetter(row)}, butaca ${number}${isTaken ? " (ocupada)" : ""}`;
    const stateClassName = isTaken ? "seat--taken" : isSelected ? "seat--selected" : "";

    const handleClick = () => onToggle({ row, number });

    return (
        <button
            type="button"
            className={`seat ${stateClassName}`}
            disabled={isDisabled}
            aria-pressed={isSelected}
            aria-label={label}
            title={label}
            onClick={handleClick}>
            {number}
        </button>
    );
};

export default SeatButton;

import { Button } from "react-bootstrap";

const FilterChip = ({ value, isSelected, onSelect, children }) => {
    const variant = isSelected ? "warning" : "outline-light";
    const borderColor = isSelected ? "border-warning" : "border-secondary";

    const handleClick = () => onSelect(value);

    return (
        <Button
            variant={variant}
            size="sm"
            className={`rounded-pill flex-shrink-0 px-3 border ${borderColor}`}
            aria-pressed={isSelected}
            onClick={handleClick}>
            {children}
        </Button>
    );
};

export default FilterChip;

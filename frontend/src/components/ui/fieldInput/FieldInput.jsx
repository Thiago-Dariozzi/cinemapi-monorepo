import { useId } from "react";
import { Form } from "react-bootstrap";

const FieldInput = ({ ref, field, value, touched, error, onChange, onBlur, optionsSources = {}, compact = false }) => {
    const id = useId();
    const helpId = `${id}-help`;
    const isInvalid = Boolean(touched && error);
    const size = compact ? "sm" : undefined;
    const options = optionsSources[field.optionsFrom] ?? [];
    const optionValueKey = field.optionValueKey ?? "id";
    const optionLabelKey = field.optionLabelKey ?? "name";

    const handleValueChange = (event) => {
        onChange(field.key, event.target.value);
    };

    const handleCheckedChange = (event) => {
        onChange(field.key, event.target.checked);
    };

    const handleBlur = () => {
        onBlur(field.key);
    };

    if (field.type === "checkbox") {
        return (
            <Form.Check
                ref={ref}
                type="checkbox"
                id={id}
                className="mb-3"
                data-bs-theme="dark"
                label={field.label}
                checked={value}
                onChange={handleCheckedChange} />
        );
    }

    return (
        <Form.Group controlId={id} className={compact ? "mb-2" : undefined} data-bs-theme="dark">
            <Form.Label>{field.label}</Form.Label>
            {field.type === "select" ? (
                <Form.Select
                    ref={ref}
                    size={size}
                    value={value}
                    isInvalid={isInvalid}
                    onChange={handleValueChange}
                    onBlur={handleBlur}>
                    <option value="">{field.placeholder}</option>
                    {options.map((option) => (
                        <option key={option[optionValueKey]} value={option[optionValueKey]}>
                            {option[optionLabelKey]}
                        </option>
                    ))}
                </Form.Select>
            ) : (
                <Form.Control
                    ref={ref}
                    type={field.type}
                    size={size}
                    min={field.min}
                    step={field.step}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    aria-describedby={field.helpText ? helpId : undefined}
                    value={value}
                    isInvalid={isInvalid}
                    onChange={handleValueChange}
                    onBlur={handleBlur} />
            )}
            {isInvalid && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
            {field.helpText && <Form.Text id={helpId} muted>{field.helpText}</Form.Text>}
        </Form.Group>
    );
};

export default FieldInput;

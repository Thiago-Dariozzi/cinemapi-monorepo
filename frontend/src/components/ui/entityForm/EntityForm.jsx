import { useRef, useState } from "react";
import { Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import FieldInput from "../fieldInput/FieldInput";
import { computeErrors, invalidFieldLabels } from "../fieldInput/FieldInput.helpers";
import { buildPayload, firstInvalidField, groupFields, rowClassName } from "./EntityForm.helpers";

const EntityForm = ({
    title,
    submitLabel = "Guardar",
    submittingLabel = submitLabel,
    fields,
    initialValues,
    optionsSources = {},
    resetOnSuccess = true,
    showMissingFields = false,
    onSubmit
}) => {
    const [form, setForm] = useState(initialValues);
    const [touched, setTouched] = useState({});
    const [submitError, setSubmitError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fieldRefs = useRef({});

    const errors = computeErrors(fields, form);
    const missingLabels = invalidFieldLabels(fields, errors);
    const rows = groupFields(fields);

    const handleChange = (key, value) => {
        setForm((prevForm) => ({ ...prevForm, [key]: value }));
    };

    const handleBlur = (key) => {
        setTouched((prevTouched) => ({ ...prevTouched, [key]: true }));
    };

    const registerField = (key) => (element) => {
        fieldRefs.current[key] = element;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmitError(null);

        const invalidField = firstInvalidField(fields, errors);
        if (invalidField) {
            setTouched(Object.fromEntries(fields.map((field) => [field.key, true])));
            fieldRefs.current[invalidField.key]?.focus();
            return;
        }

        setIsSubmitting(true);
        try {
            await onSubmit(buildPayload(fields, form));
            if (resetOnSuccess) {
                setForm(initialValues);
            }
            setTouched({});
        } catch (error) {
            setSubmitError(error?.message || "Ocurrió un error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="entity-form mx-auto mb-4 shadow" data-bs-theme="dark">
            <Card.Body className="p-4">
                <Card.Title as="h2" className="text-warning mb-4">{title}</Card.Title>
                <Form noValidate onSubmit={handleSubmit}>
                    {submitError && <p className="text-danger">{submitError}</p>}

                    {rows.map((row) => (
                        <Row key={row.key} className={rowClassName(row)}>
                            {row.fields.map((field) => (
                                <Col key={field.key} xs={field.compact ? 4 : true}>
                                    <FieldInput
                                        ref={registerField(field.key)}
                                        field={field}
                                        value={form[field.key]}
                                        touched={touched[field.key]}
                                        error={errors[field.key]}
                                        optionsSources={optionsSources}
                                        onChange={handleChange}
                                        onBlur={handleBlur} />
                                </Col>
                            ))}
                        </Row>
                    ))}

                    {showMissingFields && missingLabels.length > 0 && (
                        <p className="text-danger small">Para guardar falta completar o corregir: {missingLabels.join(", ")}</p>
                    )}

                    <Button type="submit" variant="warning" size="lg" className="w-100" disabled={isSubmitting}>
                        {isSubmitting && <Spinner as="span" animation="border" size="sm" className="me-2" aria-hidden="true" />}
                        {isSubmitting ? submittingLabel : submitLabel}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default EntityForm;

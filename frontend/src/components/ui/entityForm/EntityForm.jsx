import { useRef, useState } from "react";
import { Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import FieldInput from "../fieldInput/FieldInput";
import { errorToast } from "../notifications";
import { computeErrors, firstInvalidField, invalidFieldLabels } from "../fieldInput/FieldInput.helpers";
import { buildPayload, groupFields, rowClassName } from "./EntityForm.helpers";

const EntityForm = ({
    title,
    submitLabel = "Guardar",
    submittingLabel = submitLabel,
    fields,
    initialValues,
    optionsSources = {},
    resetOnSuccess = true,
    showMissingFields = false,
    plain = false,
    onSubmit
}) => {
    const [form, setForm] = useState(initialValues);
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const fieldRefs = useRef({});

    const errors = computeErrors(fields, form);
    const missingLabels = invalidFieldLabels(fields.filter((field) => touched[field.key]), errors);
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
            errorToast(error?.message || "Ocurrió un error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const content = (
        <>
            <h2 className="text-warning mb-4">{title}</h2>
            <Form noValidate onSubmit={handleSubmit}>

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
        </>
    );

    return plain ? content : (
        <Card className="entity-form mx-auto mb-4 shadow">
            <Card.Body className="p-4">
                {content}
            </Card.Body>
        </Card>
    );
};

export default EntityForm;

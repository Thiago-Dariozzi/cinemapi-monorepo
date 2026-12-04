import { useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import FilterChip from "../../billboard/filterChip/FilterChip";

const ReportRangeForm = ({ range, presets, onApply }) => {
    const [draft, setDraft] = useState(range);

    const handleDateChange = (event) => {
        const { name, value } = event.target;
        setDraft((prevDraft) => ({ ...prevDraft, [name]: value }));
    };

    const handlePresetSelect = (preset) => {
        const nextRange = { from: preset.from, to: preset.to };
        setDraft(nextRange);
        onApply(nextRange);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onApply(draft);
    };

    const presetChips = presets.map((preset) => (
        <FilterChip
            key={preset.label}
            value={preset}
            isSelected={preset.from === range.from && preset.to === range.to}
            onSelect={handlePresetSelect}>
            {preset.label}
        </FilterChip>
    ));

    return (
        <Card className="mb-4 shadow" data-bs-theme="dark">
            <Card.Body>
                <Form onSubmit={handleSubmit}>
                    <div className="d-flex flex-wrap gap-2 mb-3" role="group" aria-label="Rangos rápidos">
                        {presetChips}
                    </div>
                    <Row className="g-3 align-items-end">
                        <Col xs={6} md={4} lg={3}>
                            <Form.Group controlId="report-from">
                                <Form.Label>Vendidas desde</Form.Label>
                                <Form.Control type="date" name="from" value={draft.from} onChange={handleDateChange} required />
                            </Form.Group>
                        </Col>
                        <Col xs={6} md={4} lg={3}>
                            <Form.Group controlId="report-to">
                                <Form.Label>Hasta</Form.Label>
                                <Form.Control type="date" name="to" value={draft.to} onChange={handleDateChange} required />
                            </Form.Group>
                        </Col>
                        <Col xs={12} md="auto">
                            <Button type="submit" variant="warning" className="w-100">Ver reporte</Button>
                        </Col>
                    </Row>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default ReportRangeForm;

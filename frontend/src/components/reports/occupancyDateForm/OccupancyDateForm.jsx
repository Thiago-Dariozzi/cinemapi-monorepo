import { useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";

const OccupancyDateForm = ({ date, onApply }) => {
    const [draft, setDraft] = useState(date);

    const handleDateChange = (event) => {
        setDraft(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onApply(draft);
    };

    return (
        <Card className="mb-4 shadow" data-bs-theme="dark">
            <Card.Body>
                <Form onSubmit={handleSubmit}>
                    <Row className="g-3 align-items-end">
                        <Col xs={12} md={4} lg={3}>
                            <Form.Group controlId="occupancy-date">
                                <Form.Label>Día</Form.Label>
                                <Form.Control type="date" value={draft} onChange={handleDateChange} required />
                            </Form.Group>
                        </Col>
                        <Col xs={12} md="auto">
                            <Button type="submit" variant="warning" className="w-100">Ver ocupación</Button>
                        </Col>
                    </Row>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default OccupancyDateForm;

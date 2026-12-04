import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { XCircle } from "react-bootstrap-icons";
import { formatShowtime } from "../../../utils/formatShowtime";
import { STATUS_OPTIONS } from "./SalesFilters.data";

const SalesFilters = ({ filters, movies, showtimes, onChange, onClear }) => {
    const handleChange = (event) => {
        onChange(event.target.name, event.target.value);
    };

    return (
        <Card className="mb-4 shadow" data-bs-theme="dark">
            <Card.Body>
                <Form role="search" aria-label="Filtrar ventas">
                    <Row className="g-3 align-items-end">
                        <Col xs={12} md={6} lg={4}>
                            <Form.Group controlId="sales-movie">
                                <Form.Label>Película</Form.Label>
                                <Form.Select name="movieId" value={filters.movieId} onChange={handleChange}>
                                    <option value="">Todas</option>
                                    {movies.map((movie) => (
                                        <option key={movie.id} value={movie.id}>{movie.title}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col xs={12} md={6} lg={4}>
                            <Form.Group controlId="sales-showtime">
                                <Form.Label>Función</Form.Label>
                                <Form.Select
                                    name="showtimeId"
                                    value={filters.showtimeId}
                                    onChange={handleChange}
                                    disabled={!filters.movieId}>
                                    <option value="">{filters.movieId ? "Todas" : "Elegí una película"}</option>
                                    {showtimes.map((showtime) => (
                                        <option key={showtime.id} value={showtime.id}>{formatShowtime(showtime.startTime)}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col xs={12} lg={4}>
                            <Form.Group controlId="sales-status">
                                <Form.Label>Estado</Form.Label>
                                <Form.Select name="status" value={filters.status} onChange={handleChange}>
                                    {STATUS_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col xs={6} lg={4}>
                            <Form.Group controlId="sales-from">
                                <Form.Label>Vendidas desde</Form.Label>
                                <Form.Control type="date" name="from" value={filters.from} onChange={handleChange} />
                            </Form.Group>
                        </Col>
                        <Col xs={6} lg={4}>
                            <Form.Group controlId="sales-to">
                                <Form.Label>Hasta</Form.Label>
                                <Form.Control type="date" name="to" value={filters.to} onChange={handleChange} />
                            </Form.Group>
                        </Col>
                        <Col xs={12} lg={4}>
                            <Button variant="outline-light" className="border border-light w-100" onClick={onClear}>
                                <XCircle className="me-2" aria-hidden="true" />
                                Limpiar filtros
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default SalesFilters;

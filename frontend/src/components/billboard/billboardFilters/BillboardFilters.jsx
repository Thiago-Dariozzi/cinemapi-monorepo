import { Card, Col, Row } from "react-bootstrap";
import { dayChipLabel } from "../../../utils/dates";
import FilterChip from "../filterChip/FilterChip";

const BillboardFilters = ({ genres, dateKeys, today, genreId, date, onGenreChange, onDateChange }) => {
    const dayChips = dateKeys.map((key) => {
        const label = dayChipLabel(key, today);
        return (
            <FilterChip key={key} value={key} isSelected={date === key} onSelect={onDateChange}>
                <span className="d-block text-capitalize">{label.name}</span>
                <span className="d-block small fw-normal">{label.date}</span>
            </FilterChip>
        );
    });

    const genreChips = genres.map((genre) => (
        <FilterChip key={genre.id} value={genre.id} isSelected={genreId === genre.id} onSelect={onGenreChange}>
            {genre.name}
        </FilterChip>
    ));

    return (
        <Card className="my-4 shadow" data-bs-theme="dark">
            <Card.Body>
                <Row className="g-3">
                    <Col md={6} role="group" aria-labelledby="billboard-filter-day">
                        <p id="billboard-filter-day" className="text-secondary text-uppercase small mb-2">Día</p>
                        <div className="d-flex align-items-center gap-2 overflow-auto pb-2">
                            <FilterChip value="" isSelected={!date} onSelect={onDateChange}>Todos</FilterChip>
                            {dayChips}
                        </div>
                    </Col>
                    <Col md={6} role="group" aria-labelledby="billboard-filter-genre">
                        <p id="billboard-filter-genre" className="text-secondary text-uppercase small mb-2">Género</p>
                        <div className="d-flex align-items-center gap-2 overflow-auto pb-2">
                            <FilterChip value="" isSelected={!genreId} onSelect={onGenreChange}>Todos</FilterChip>
                            {genreChips}
                        </div>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default BillboardFilters;

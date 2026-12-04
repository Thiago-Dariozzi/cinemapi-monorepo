import { Col, Row } from "react-bootstrap";
import { dayChipLabel, formatLongDate } from "../../../utils/dates";
import FilterChip from "../filterChip/FilterChip";
import ShowtimeSlot from "../showtimeSlot/ShowtimeSlot";

const ShowtimeSchedule = ({ days, selectedDate, today, canBuy, onSelectDate, onBuy }) => {
    const selectedDay = days.find((day) => day.date === selectedDate) ?? days[0];

    const handleBuy = (showtime) => onBuy(showtime, selectedDay.date);

    const longDate = formatLongDate(selectedDay.date);
    const dayTitle = `${longDate.charAt(0).toUpperCase()}${longDate.slice(1)}`;

    const dayChips = days.map((day) => {
        const label = dayChipLabel(day.date, today);
        return (
            <FilterChip key={day.date} value={day.date} isSelected={day.date === selectedDay.date} onSelect={onSelectDate}>
                <span className="d-block text-capitalize">{label.name}</span>
                <span className="d-block small fw-normal">{label.date}</span>
            </FilterChip>
        );
    });

    const slots = selectedDay.showtimes.map((showtime) => (
        <Col as="li" key={showtime.id}>
            <ShowtimeSlot showtime={showtime} canBuy={canBuy} onBuy={handleBuy} />
        </Col>
    ));

    return (
        <>
            <div className="d-flex align-items-center gap-2 overflow-auto pb-2" role="group" aria-label="Días con funciones">
                {dayChips}
            </div>
            <h3 className="h6 text-secondary mt-3 mb-3" aria-live="polite">{dayTitle}</h3>
            <Row as="ul" xs={2} sm={3} lg={4} xl={6} className="g-3 list-unstyled">
                {slots}
            </Row>
        </>
    );
};

export default ShowtimeSchedule;

import { useRef, useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import DatePicker, { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale/es";
import "react-datepicker/dist/react-datepicker.css";
import { useScreenOccupancy } from "../../../hooks/useScreenOccupancy";
import { formatMoney } from "../../../utils/money";
import { errorToast } from "../../ui/notifications";
import {
    buildOccupiedRanges,
    buildPendingRange,
    combineDateAndTime,
    describeOccupancy,
    findConflict,
    formatRange,
    startOfToday,
    toDateOnlyString,
    toLocalIsoString,
    validateShowtime,
} from "./ShowtimeForm.helpers";

registerLocale("es", es);

const DATEPICKER_PORTAL_ID = "cinemapi-datepicker-portal";

const ShowtimeForm = ({ movieId, movieDurationMinutes, movieSuggestedPrice, screens, movies, onAdd, onCancel }) => {
    const [screenId, setScreenId] = useState("");
    const [date, setDate] = useState(null);
    const [time, setTime] = useState(null);
    const [price, setPrice] = useState(movieSuggestedPrice ?? "");
    const [touched, setTouched] = useState({});
    const [isSaving, setIsSaving] = useState(false);
    const screenRef = useRef(null);
    const priceRef = useRef(null);

    const today = startOfToday();
    const occupancy = useScreenOccupancy(screenId, date ? toDateOnlyString(date) : null);
    const errors = validateShowtime({ screenId, date, time, price }, today);
    const occupiedRanges = buildOccupiedRanges(occupancy.list, movies);
    const conflict = findConflict(buildPendingRange(date, time, movieDurationMinutes), occupiedRanges);
    const status = screenId && date
        ? describeOccupancy({ isLoading: occupancy.isLoading, error: occupancy.error, hasTime: Boolean(time), conflict, occupiedRanges })
        : null;
    const pricePlaceholder = movieSuggestedPrice != null
        ? `Sugerido: ${formatMoney(movieSuggestedPrice)}`
        : "Precio de esta función";
    const isInvalid = (key) => Boolean(touched[key] && errors[key]);

    const handleBlur = (key) => () => setTouched((prevTouched) => ({ ...prevTouched, [key]: true }));

    const handleScreenChange = (event) => setScreenId(event.target.value);

    const handlePriceChange = (event) => setPrice(event.target.value);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (Object.values(errors).some((error) => error !== null)) {
            setTouched({ screenId: true, date: true, time: true, price: true });
            if (errors.screenId) screenRef.current?.focus();
            else if (errors.price && !errors.date && !errors.time) priceRef.current?.focus();
            return;
        }
        if (conflict) {
            errorToast(`Esa franja se superpone con "${conflict.title}" (${formatRange(conflict)}). Elegí otro horario.`);
            return;
        }

        setIsSaving(true);
        try {
            await onAdd({
                movieId,
                screenId,
                startTime: toLocalIsoString(combineDateAndTime(date, time)),
                price: Number(price),
            });
        } catch (error) {
            errorToast(error.message);
            setIsSaving(false);
        }
    };

    const screenOptions = screens.map((screen) => (
        <option key={screen.id} value={screen.id}>{screen.name}</option>
    ));

    return (
        <Form noValidate className="mt-3" onSubmit={handleSubmit}>
            <Form.Group className="mb-2" controlId={`showtime-screen-${movieId}`}>
                <Form.Label>Sala</Form.Label>
                <Form.Select
                    ref={screenRef}
                    size="sm"
                    value={screenId}
                    onChange={handleScreenChange}
                    onBlur={handleBlur("screenId")}
                    isInvalid={isInvalid("screenId")}>
                    <option value="">Seleccionar sala...</option>
                    {screenOptions}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.screenId}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-2" controlId={`showtime-date-${movieId}`}>
                <Form.Label>Fecha</Form.Label>
                <DatePicker
                    selected={date}
                    onChange={setDate}
                    onCalendarClose={handleBlur("date")}
                    minDate={today}
                    locale="es"
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Elegir fecha"
                    customInput={<Form.Control size="sm" isInvalid={isInvalid("date")} />}
                    wrapperClassName="d-block"
                    portalId={DATEPICKER_PORTAL_ID} />
                {isInvalid("date") && <Form.Control.Feedback type="invalid" className="d-block">{errors.date}</Form.Control.Feedback>}
            </Form.Group>

            <Form.Group className="mb-2" controlId={`showtime-time-${movieId}`}>
                <Form.Label>Hora de inicio</Form.Label>
                <DatePicker
                    selected={time}
                    onChange={setTime}
                    onCalendarClose={handleBlur("time")}
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={15}
                    timeCaption="Hora"
                    dateFormat="HH:mm"
                    locale="es"
                    placeholderText="Elegir hora"
                    customInput={<Form.Control size="sm" isInvalid={isInvalid("time")} />}
                    wrapperClassName="d-block"
                    portalId={DATEPICKER_PORTAL_ID} />
                {isInvalid("time") && <Form.Control.Feedback type="invalid" className="d-block">{errors.time}</Form.Control.Feedback>}
            </Form.Group>

            {status && (
                <Alert variant={status.variant} className="py-2 small" data-bs-theme="dark">
                    {status.message}
                </Alert>
            )}

            <Form.Group className="mb-3" controlId={`showtime-price-${movieId}`}>
                <Form.Label>Precio</Form.Label>
                <Form.Control
                    ref={priceRef}
                    type="number"
                    min="0"
                    step="0.01"
                    size="sm"
                    value={price}
                    onChange={handlePriceChange}
                    onBlur={handleBlur("price")}
                    placeholder={pricePlaceholder}
                    isInvalid={isInvalid("price")} />
                <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
            </Form.Group>

            <div className="d-flex gap-2">
                <Button type="submit" variant="warning" size="sm" disabled={isSaving || occupancy.isLoading}>
                    {isSaving ? "Guardando..." : "Guardar función"}
                </Button>
                <Button variant="secondary" size="sm" onClick={onCancel} disabled={isSaving}>
                    Cancelar
                </Button>
            </div>
        </Form>
    );
};

export default ShowtimeForm;

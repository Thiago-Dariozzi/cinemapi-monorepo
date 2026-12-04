import { Alert } from "react-bootstrap";
import { Link } from "react-router";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import ShowtimeSchedule from "../showtimeSchedule/ShowtimeSchedule";

const MovieSchedule = ({ isShowing, schedule, today, selectedDate, canBuy, isStaffUser, onSelectDate, onBuy }) => {
    if (!isShowing) return <EmptyState title="Esta película no está en cartelera." />;
    if (schedule.loading) return <LoadingState message="Buscando funciones..." />;
    if (schedule.error) return <ErrorState message={schedule.error} onRetry={schedule.reload} />;
    if (schedule.data.length === 0) {
        return (
            <EmptyState title="Por ahora no hay funciones programadas.">
                <Link to="/cartelera" className="btn btn-outline-warning border border-warning">
                    Ver otras películas
                </Link>
            </EmptyState>
        );
    }

    return (
        <>
            {isStaffUser && (
                <Alert variant="info" className="small py-2" data-bs-theme="dark">
                    Entraste como staff: la compra de entradas es para clientes.
                </Alert>
            )}
            <ShowtimeSchedule
                days={schedule.data}
                selectedDate={selectedDate}
                today={today}
                canBuy={canBuy}
                onSelectDate={onSelectDate}
                onBuy={onBuy} />
        </>
    );
};

export default MovieSchedule;

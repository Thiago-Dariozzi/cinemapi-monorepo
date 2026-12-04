import { useCallback, useState } from "react";
import { getOccupancyReport } from "../../../api/reportApi";
import { useAsyncData } from "../../../hooks/useAsyncData";
import { formatLongDate, toDateKey } from "../../../utils/dates";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import OccupancyDateForm from "../occupancyDateForm/OccupancyDateForm";
import OccupancyTable from "../occupancyTable/OccupancyTable";

const OccupancyReport = () => {
    const [date, setDate] = useState(() => toDateKey(new Date()));
    const fetchOccupancy = useCallback(() => getOccupancyReport(date), [date]);
    const { data: report, loading, error, errorStatus, reload } = useAsyncData(fetchOccupancy, "No se pudo obtener el reporte de ocupación.");

    const renderReport = () => {
        if (loading) return <LoadingState message="Calculando ocupación..." />;
        if (error) {
            const canRetry = errorStatus !== 400;
            return <ErrorState message={error} onRetry={canRetry ? reload : undefined} />;
        }
        return (
            <>
                <p className="text-secondary" aria-live="polite">Funciones del {formatLongDate(report.date)}.</p>
                {report.showtimes.length === 0
                    ? <EmptyState title="No hay funciones ese día." />
                    : <OccupancyTable report={report} />}
            </>
        );
    };

    return (
        <section className="mb-5" aria-labelledby="occupancy-report-title">
            <h2 id="occupancy-report-title" className="h4 mb-3">Ocupación</h2>
            <OccupancyDateForm date={date} onApply={setDate} />
            {renderReport()}
        </section>
    );
};

export default OccupancyReport;

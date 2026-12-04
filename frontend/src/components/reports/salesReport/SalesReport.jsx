import { useCallback, useState } from "react";
import { getSalesReport } from "../../../api/reportApi";
import { useAsyncData } from "../../../hooks/useAsyncData";
import { formatLongDate } from "../../../utils/dates";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import MovieSalesTable from "../movieSalesTable/MovieSalesTable";
import ReportRangeForm from "../reportRangeForm/ReportRangeForm";
import SummaryCards from "../summaryCards/SummaryCards";
import { defaultRange, rangePresets } from "./SalesReport.helpers";

const SalesReport = () => {
    const presets = rangePresets(new Date());
    const [range, setRange] = useState(() => defaultRange(presets));
    const fetchSales = useCallback(() => getSalesReport(range), [range]);
    const { data: report, loading, error, errorStatus, reload } = useAsyncData(fetchSales, "No se pudo obtener el reporte de ventas.");

    const renderReport = () => {
        if (loading) return <LoadingState message="Calculando ventas..." />;
        if (error) {
            const canRetry = errorStatus !== 400;
            return <ErrorState message={error} onRetry={canRetry ? reload : undefined} />;
        }
        return (
            <>
                <p className="text-secondary" aria-live="polite">
                    Mostrando compras del {formatLongDate(report.from)} al {formatLongDate(report.to)}.
                </p>
                <SummaryCards report={report} />
                {report.byMovie.length === 0
                    ? <EmptyState title="No hubo ventas confirmadas en ese período." />
                    : <MovieSalesTable report={report} />}
            </>
        );
    };

    return (
        <section className="mb-5" aria-labelledby="sales-report-title">
            <h2 id="sales-report-title" className="h4 mb-1">Ventas</h2>
            <p className="text-secondary small">Compras confirmadas según el día en que se hicieron.</p>
            <ReportRangeForm range={range} presets={presets} onApply={setRange} />
            {renderReport()}
        </section>
    );
};

export default SalesReport;

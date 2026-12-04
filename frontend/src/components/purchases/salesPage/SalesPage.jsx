import { useCallback, useState } from "react";
import { CashCoin } from "react-bootstrap-icons";
import { getAllMovies } from "../../../api/movieApi";
import { cancelPurchase, getPurchases } from "../../../api/purchaseApi";
import { getShowtimesByMovie } from "../../../api/showtimeApi";
import { useEntityList } from "../../../hooks/useEntityList";
import { usePurchaseList } from "../../../hooks/usePurchaseList";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import PurchaseList from "../purchaseList/PurchaseList";
import SalesFilters from "../salesFilters/SalesFilters";
import { EMPTY_FILTERS } from "./SalesPage.data";
import { describeSales } from "./SalesPage.helpers";

const noShowtimes = () => Promise.resolve([]);

const SalesPage = () => {
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const { list: movies } = useEntityList(getAllMovies, "No se pudieron cargar las películas.");
    const fetchShowtimes = useCallback(
        () => (filters.movieId ? getShowtimesByMovie(filters.movieId) : noShowtimes()),
        [filters.movieId],
    );
    const { list: showtimes } = useEntityList(fetchShowtimes, "No se pudieron cargar las funciones.");
    const fetchPurchases = useCallback(() => getPurchases(filters), [filters]);
    const { purchases, loading, error, reload, cancel } = usePurchaseList(fetchPurchases, cancelPurchase, "No se pudieron cargar las ventas.");

    const handleFilterChange = (key, value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [key]: value,
            ...(key === "movieId" && { showtimeId: "" }),
        }));
    };

    const handleClearFilters = () => {
        setFilters(EMPTY_FILTERS);
    };

    const renderSales = () => {
        if (loading) return <LoadingState message="Cargando ventas..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (purchases.length === 0) {
            return <EmptyState title="No hay ventas con esos filtros.">Probá con otros o limpiá los filtros.</EmptyState>;
        }
        return (
            <>
                <p className="text-secondary">{describeSales(purchases)}</p>
                <PurchaseList purchases={purchases} showCustomer onCancel={cancel} />
            </>
        );
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <CashCoin className="me-2" aria-hidden="true" />
                Ventas
            </h1>
            <SalesFilters
                filters={filters}
                movies={movies}
                showtimes={filters.movieId ? showtimes : []}
                onChange={handleFilterChange}
                onClear={handleClearFilters} />
            {renderSales()}
        </section>
    );
};

export default SalesPage;

import { Link } from "react-router";
import { TicketPerforated } from "react-bootstrap-icons";
import { cancelMyPurchase, getMyPurchases } from "../../../api/purchaseApi";
import { usePurchaseList } from "../../../hooks/usePurchaseList";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import PurchaseList from "../purchaseList/PurchaseList";
import { CANCEL_HINT } from "./MyPurchases.data";
import { splitPurchases } from "./MyPurchases.helpers";

const MyPurchases = () => {
    const { purchases, loading, error, reload, cancel } = usePurchaseList(getMyPurchases, cancelMyPurchase, "No se pudieron cargar tus compras.");

    const renderPurchases = () => {
        if (loading) return <LoadingState message="Cargando tus entradas..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;

        const { upcoming, past } = splitPurchases(purchases, new Date());
        return (
            <>
                <h2 className="h4 mb-3">Próximas</h2>
                {upcoming.length === 0 ? (
                    <EmptyState title="No tenés entradas para funciones próximas.">
                        <Link to="/cartelera" className="link-warning">Ver la cartelera</Link>
                    </EmptyState>
                ) : (
                    <PurchaseList purchases={upcoming} cancelHint={CANCEL_HINT} onCancel={cancel} />
                )}

                <h2 className="h4 mt-4 mb-3">Pasadas</h2>
                {past.length === 0
                    ? <EmptyState title="Todavía no fuiste a ninguna función." />
                    : <PurchaseList purchases={past} />}
            </>
        );
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <TicketPerforated className="me-2" aria-hidden="true" />
                Mis entradas
            </h1>
            {renderPurchases()}
        </section>
    );
};

export default MyPurchases;

import { Link } from "react-router";
import { TicketPerforated } from "react-bootstrap-icons";
import { cancelMyPurchase, getMyPurchases } from "../api/purchaseApi";
import { usePurchaseList } from "../hooks/usePurchaseList";
import PurchaseList from "../components/purchases/purchaseList/PurchaseList";

const CANCEL_HINT = "Ya no se puede cancelar: faltan 2 horas o menos para la función.";

const MyPurchases = () => {
    const now = new Date();
    const { purchases, loading, error, cancel } = usePurchaseList(getMyPurchases, cancelMyPurchase, "No se pudieron cargar tus compras.");

    if (loading) return <p className="msg-loading">Cargando tus entradas...</p>;
    if (error) return <p className="msg-error">{error}</p>;

    const isUpcoming = (purchase) => new Date(purchase.startTime) > now;
    const upcoming = purchases.filter(isUpcoming).reverse();
    const past = purchases.filter((purchase) => !isUpcoming(purchase));

    return (
        <section className="dashboard">
            <h1 className="section-title"><TicketPerforated className="me-2" aria-hidden="true" />Mis entradas</h1>

            <h2 className="purchase-section__title">Próximas</h2>
            {upcoming.length === 0 ? (
                <p className="msg-empty">
                    No tenés entradas para funciones próximas. <Link to="/cartelera">Ver la cartelera</Link>
                </p>
            ) : (
                <PurchaseList purchases={upcoming} cancelHint={CANCEL_HINT} onCancel={cancel} />
            )}

            <h2 className="purchase-section__title">Pasadas</h2>
            {past.length === 0
                ? <p className="msg-empty">Todavía no fuiste a ninguna función.</p>
                : <PurchaseList purchases={past} />}
        </section>
    );
};

export default MyPurchases;

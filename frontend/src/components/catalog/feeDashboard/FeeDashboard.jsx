import { Alert } from "react-bootstrap";
import { ExclamationTriangle, Receipt } from "react-bootstrap-icons";
import { addFee, deleteFee, getAllFees, updateFee } from "../../../api/feeApi";
import { useEntityCrud } from "../../../hooks/useEntityCrud";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import FeeContainer from "../feeContainer/FeeContainer";
import NewFee from "../newFee/NewFee";

const FeeDashboard = () => {
    const {
        list: fees,
        loading: isLoading,
        refreshing: isRefreshing,
        error,
        reload,
        handleAdd,
        handleUpdate,
        handleDelete,
    } = useEntityCrud({
        fetchAll: getAllFees,
        addFn: addFee,
        updateFn: updateFee,
        deleteFn: deleteFee,
        messages: {
            fetchError: "No se pudieron cargar los cargos.",
            addSuccess: "Cargo creado correctamente",
            updateSuccess: "Cargo actualizado correctamente",
            deleteSuccess: "Cargo eliminado",
        },
        reloadAfterMutation: true,
    });

    const hasCurrent = fees.some((fee) => fee.isCurrent);

    const renderFees = () => {
        if (isLoading || (isRefreshing && error)) return <LoadingState message="Cargando cargos..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (fees.length === 0) {
            return <EmptyState title="Todavía no hay cargos.">Creá el primero con el formulario de arriba.</EmptyState>;
        }
        return (
            <>
                {!hasCurrent && (
                    <Alert variant="warning" className="mt-4" data-bs-theme="dark">
                        <ExclamationTriangle className="me-2" aria-hidden="true" />
                        No hay ningún cargo vigente: las compras nuevas no suman cargo por servicio.
                    </Alert>
                )}
                <FeeContainer fees={fees} onEdit={handleUpdate} onDelete={handleDelete} />
            </>
        );
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <Receipt className="me-2" aria-hidden="true" />
                Cargos
            </h1>
            <NewFee onAddFee={handleAdd} />
            {renderFees()}
        </section>
    );
};

export default FeeDashboard;

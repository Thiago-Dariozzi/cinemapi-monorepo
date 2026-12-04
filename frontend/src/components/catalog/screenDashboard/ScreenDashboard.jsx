import { Display } from "react-bootstrap-icons";
import { addNewScreen, deleteScreen, getAllScreens, updateScreen } from "../../../api/screenApi";
import { useEntityCrud } from "../../../hooks/useEntityCrud";
import EmptyState from "../../ui/emptyState/EmptyState";
import ErrorState from "../../ui/errorState/ErrorState";
import LoadingState from "../../ui/loadingState/LoadingState";
import NewScreen from "../newScreen/NewScreen";
import ScreenContainer from "../screenContainer/ScreenContainer";

const ScreenDashboard = () => {
    const {
        list: screens,
        loading: isLoading,
        refreshing: isRefreshing,
        error,
        reload,
        handleAdd,
        handleUpdate,
        handleDelete,
    } = useEntityCrud({
        fetchAll: getAllScreens,
        addFn: addNewScreen,
        updateFn: updateScreen,
        deleteFn: deleteScreen,
        messages: {
            fetchError: "No se pudieron cargar las salas.",
            addSuccess: "Sala creada correctamente",
            updateSuccess: "Sala actualizada correctamente",
            deleteSuccess: "Sala eliminada",
        },
    });

    const renderScreens = () => {
        if (isLoading || isRefreshing) return <LoadingState message="Cargando salas..." />;
        if (error) return <ErrorState message={error} onRetry={reload} />;
        if (screens.length === 0) {
            return <EmptyState title="Todavía no hay salas.">Creá la primera con el formulario de arriba.</EmptyState>;
        }
        return <ScreenContainer screens={screens} onEdit={handleUpdate} onDelete={handleDelete} />;
    };

    return (
        <section className="px-3">
            <h1 className="h2 text-warning mb-4">
                <Display className="me-2" aria-hidden="true" />
                Salas
            </h1>
            <NewScreen onAddScreen={handleAdd} />
            {renderScreens()}
        </section>
    );
};

export default ScreenDashboard;

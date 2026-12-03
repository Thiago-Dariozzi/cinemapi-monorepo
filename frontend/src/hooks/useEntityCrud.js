import { useCallback, useEffect, useState } from "react";
import { successToast } from "../components/ui/notifications";

const mergeResult = (item, payload, result) => ({
    ...item,
    ...payload,
    ...(result && typeof result === "object" ? result : {}),
});

export const useEntityCrud = ({
    fetchAll,
    addFn,
    updateFn,
    deleteFn,
    restoreFn,
    messages = {},
    softDelete = false,
    reloadAfterMutation = false,
}) => {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadToken, setReloadToken] = useState(0);
    const [loadedRequest, setLoadedRequest] = useState(null);

    const fetchErrorMessage = messages.fetchError ?? "No se pudo conectar con el servidor.";

    useEffect(() => {
        let ignore = false;
        fetchAll()
            .then((data) => {
                if (ignore) return;
                setList(data);
                setError(null);
            })
            .catch(() => {
                if (ignore) return;
                setError(fetchErrorMessage);
            })
            .finally(() => {
                if (ignore) return;
                setLoading(false);
                setLoadedRequest({ fetchAll, reloadToken });
            });
        return () => { ignore = true; };
    }, [fetchAll, fetchErrorMessage, reloadToken]);

    const refreshing = !loading
        && (loadedRequest?.fetchAll !== fetchAll || loadedRequest?.reloadToken !== reloadToken);

    const reload = useCallback(() => setReloadToken((token) => token + 1), []);

    const mutate = async (action, applyToList, successMessage) => {
        const result = await action();
        setList(applyToList(result));
        successToast(successMessage);
        if (reloadAfterMutation) reload();
        return result;
    };

    const handleAdd = addFn && ((payload) => mutate(
        () => addFn(payload),
        (created) => (prev) => [created, ...prev],
        messages.addSuccess,
    ));

    const handleUpdate = updateFn && ((id, payload) => mutate(
        () => updateFn(id, payload),
        (result) => (prev) => prev.map((item) => (item.id === id ? mergeResult(item, payload, result) : item)),
        messages.updateSuccess,
    ));

    const handleDelete = deleteFn && ((id) => mutate(
        () => deleteFn(id),
        () => (prev) => (softDelete
            ? prev.map((item) => (item.id === id ? { ...item, isActive: false } : item))
            : prev.filter((item) => item.id !== id)),
        messages.deleteSuccess,
    ));

    const handleRestore = restoreFn && ((id) => mutate(
        () => restoreFn(id),
        () => (prev) => prev.map((item) => (item.id === id ? { ...item, isActive: true } : item)),
        messages.restoreSuccess,
    ));

    return { list, loading, refreshing, error, reload, handleAdd, handleUpdate, handleDelete, handleRestore };
};

import { useCallback, useEffect, useState } from "react";

export const useApiList = (fetchList) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadToken, setReloadToken] = useState(0);

    useEffect(() => {
        let ignore = false;
        fetchList()
            .then((data) => {
                if (ignore) return;
                setItems(data);
                setError(null);
            })
            .catch((fetchError) => {
                if (ignore) return;
                setError(fetchError.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [fetchList, reloadToken]);

    const reload = useCallback(() => {
        setLoading(true);
        setReloadToken((token) => token + 1);
    }, []);

    return { items, loading, error, reload };
};

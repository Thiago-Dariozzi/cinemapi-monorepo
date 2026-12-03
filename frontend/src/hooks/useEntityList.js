import { useEffect, useState } from "react";
import { errorToast } from "../components/ui/notifications";

export const useEntityList = (fetchAll, errorMessage = "No se pudieron cargar los datos.") => {
    const [list, setList] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        fetchAll()
            .then((data) => {
                if (ignore) return;
                setList(data);
                setError(null);
            })
            .catch((err) => {
                if (ignore) return;
                const message = err?.message || errorMessage;
                setError(message);
                errorToast(message);
            });

        return () => { ignore = true; };
    }, [fetchAll, errorMessage]);

    return { list, error };
};

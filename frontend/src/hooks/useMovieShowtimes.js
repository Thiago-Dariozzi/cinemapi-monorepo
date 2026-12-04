import { useEffect, useState } from "react";
import { addShowtime, deleteShowtime, getShowtimesByMovie } from "../api/showtimeApi";
import { successToast } from "../components/ui/notifications";

const byStartTime = (first, second) => first.startTime.localeCompare(second.startTime);

export const useMovieShowtimes = (movieId) => {
    const [showtimes, setShowtimes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadToken, setReloadToken] = useState(0);

    useEffect(() => {
        let ignore = false;

        getShowtimesByMovie(movieId)
            .then((data) => {
                if (ignore) return;
                setShowtimes(data);
                setError(null);
            })
            .catch(() => {
                if (!ignore) setError("No se pudieron cargar las funciones de esta película.");
            })
            .finally(() => {
                if (!ignore) setIsLoading(false);
            });

        return () => { ignore = true; };
    }, [movieId, reloadToken]);

    const reload = () => {
        setIsLoading(true);
        setReloadToken((token) => token + 1);
    };

    const handleAdd = async (showtime) => {
        const created = await addShowtime(showtime);
        setShowtimes((prevShowtimes) => [...prevShowtimes, created].sort(byStartTime));
        successToast("Función creada correctamente");
        return created;
    };

    const handleDelete = async (id) => {
        await deleteShowtime(id);
        setShowtimes((prevShowtimes) => prevShowtimes.filter((showtime) => showtime.id !== id));
        successToast("Función eliminada");
    };

    return { showtimes, isLoading, error, reload, handleAdd, handleDelete };
};

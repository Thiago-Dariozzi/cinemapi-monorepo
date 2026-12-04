import { useEffect, useState } from "react";
import { getOccupiedShowtimesByScreen } from "../api/showtimeApi";

export const useScreenOccupancy = (screenId, date) => {
    const [occupancy, setOccupancy] = useState({ key: null, list: [], error: null });
    const key = screenId && date ? `${screenId}|${date}` : null;

    useEffect(() => {
        if (!screenId || !date) return undefined;

        const requestKey = `${screenId}|${date}`;
        let ignore = false;

        getOccupiedShowtimesByScreen(screenId, date)
            .then((list) => {
                if (!ignore) setOccupancy({ key: requestKey, list, error: null });
            })
            .catch((error) => {
                if (!ignore) setOccupancy({ key: requestKey, list: [], error: error.message });
            });

        return () => { ignore = true; };
    }, [screenId, date]);

    const isCurrent = key !== null && occupancy.key === key;

    return {
        isLoading: key !== null && !isCurrent,
        error: isCurrent ? occupancy.error : null,
        list: isCurrent ? occupancy.list : [],
    };
};

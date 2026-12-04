import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { configureHttpClient } from "../../../api/httpClient";
import { ROLES } from "../../../auth/roles";
import { AuthContext } from "./auth.context";

const TOKEN_KEY = "cinemapi-token";
const KNOWN_ROLES = Object.values(ROLES);

const sessionFromToken = (token) => {
    if (!token) return null;
    try {
        const { sub, name, email, role, exp } = jwtDecode(token);
        const expiresAt = exp * 1000;
        if (!KNOWN_ROLES.includes(role) || expiresAt <= Date.now()) return null;
        return { token, expiresAt, user: { id: sub, name, email, role } };
    } catch {
        return null;
    }
};

const readStoredSession = () => {
    try {
        return sessionFromToken(localStorage.getItem(TOKEN_KEY));
    } catch {
        return null;
    }
};

const storeToken = (token) => {
    try {
        if (token) localStorage.setItem(TOKEN_KEY, token);
        else localStorage.removeItem(TOKEN_KEY);
    } catch {
        // Storage blocked (private mode): the session lives only in memory.
    }
};

const AuthContextProvider = ({ children }) => {
    const [session, setSession] = useState(readStoredSession);
    const [isSessionExpired, setIsSessionExpired] = useState(false);

    const token = session?.token ?? null;
    const expiresAt = session?.expiresAt;

    const endSession = useCallback((expired) => {
        storeToken(null);
        setSession(null);
        setIsSessionExpired(expired);
    }, []);

    // Layout effect: it runs before the children's effects, so their first requests already carry the token.
    useLayoutEffect(() => {
        configureHttpClient({
            tokenProvider: () => token,
            unauthorizedHandler: () => {
                if (token) endSession(true);
            },
        });
    }, [token, endSession]);

    useEffect(() => {
        if (!expiresAt) return;
        const timer = setTimeout(() => endSession(true), expiresAt - Date.now());
        return () => clearTimeout(timer);
    }, [expiresAt, endSession]);

    useEffect(() => {
        const handleStorage = (event) => {
            if (event.key === TOKEN_KEY || event.key === null) setSession(readStoredSession());
        };
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    const handleUserLogin = (newToken) => {
        storeToken(newToken);
        setSession(sessionFromToken(newToken));
        setIsSessionExpired(false);
    };

    const handleUserLogout = () => endSession(false);

    const handleUserNameChange = (name) => {
        setSession((prevSession) => prevSession && { ...prevSession, user: { ...prevSession.user, name } });
    };

    const value = {
        token,
        user: session?.user ?? null,
        isAuthenticated: session !== null,
        isSessionExpired,
        handleUserLogin,
        handleUserLogout,
        handleUserNameChange,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContextProvider;

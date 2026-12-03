import { createContext } from "react";

export const AuthContext = createContext({
    token: null,
    user: null,
    isAuthenticated: false,
    isSessionExpired: false,
    handleUserLogin: () => {},
    handleUserLogout: () => {},
    handleUserNameChange: () => {},
});

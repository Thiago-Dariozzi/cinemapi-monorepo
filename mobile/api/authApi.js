import { request } from "./httpClient";

export const login = ({ email, password }) =>
    request("/auth/login", {
        method: "POST",
        body: { email: email.trim(), password },
        errorMessage: "No se pudo iniciar sesión",
    });

import { request } from "./httpClient";

export const login = async ({ email, password }) => {
    const { token } = await request("/auth/login", {
        method: "POST",
        body: { email: email.trim(), password },
        errorMessage: "No se pudo iniciar sesión",
        anonymous: true,
    });
    return token;
};

export const register = async ({ name, email, password }) => {
    const { token } = await request("/auth/register", {
        method: "POST",
        body: { name: name.trim(), email: email.trim(), password },
        errorMessage: "No se pudo crear la cuenta",
        anonymous: true,
    });
    return token;
};

export const updateProfile = ({ name }) =>
    request("/auth/me", { method: "PUT", body: { name: name.trim() }, errorMessage: "No se pudo actualizar el perfil" });

export const changePassword = ({ currentPassword, newPassword }) =>
    request("/auth/password", {
        method: "PUT",
        body: { currentPassword, newPassword },
        errorMessage: "No se pudo cambiar la contraseña",
    });

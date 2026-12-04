const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error("Falta EXPO_PUBLIC_API_URL: copiá .env.example a .env.local y poné la IP de tu computadora");
}

const readApiError = (problem, fallback) => {
    if (problem?.errors) {
        return Object.values(problem.errors).flat().join(" ");
    }
    return problem?.detail || fallback;
};

export const request = async (path, { method = "GET", body, token, errorMessage = "Error de comunicación con el servidor" } = {}) => {
    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers: {
                Accept: "application/json",
                ...(body !== undefined && { "Content-Type": "application/json" }),
                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    } catch (networkError) {
        throw new Error("No se pudo conectar con el servidor", { cause: networkError });
    }
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
        const error = new Error(readApiError(data, errorMessage));
        error.status = response.status;
        throw error;
    }
    return data;
};

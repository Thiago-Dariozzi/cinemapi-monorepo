import { request } from "./httpClient";

export const getMyPurchases = (token) =>
    request("/purchase/mine", { token, errorMessage: "Error al obtener tus entradas" });

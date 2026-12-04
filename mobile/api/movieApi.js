import { request } from "./httpClient";

export const getActiveMovies = () => request("/movie/active", { errorMessage: "Error al obtener la cartelera" });

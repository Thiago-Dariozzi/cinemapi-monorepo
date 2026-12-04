import { People, ShieldLock } from "react-bootstrap-icons";
import { ROLES } from "../../../auth/roles";

export const USER_TEXTS = {
    [ROLES.client]: {
        Icon: People,
        page: "Clientes",
        form: "Agregar nuevo cliente",
        loading: "Cargando clientes...",
        fetchError: "No se pudieron cargar los clientes.",
        empty: "Todavía no hay clientes.",
    },
    [ROLES.admin]: {
        Icon: ShieldLock,
        page: "Administradores",
        form: "Agregar nuevo administrador",
        loading: "Cargando administradores...",
        fetchError: "No se pudieron cargar los administradores.",
        empty: "Todavía no hay administradores.",
    },
};

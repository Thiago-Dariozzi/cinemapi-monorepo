import { useContext } from "react";
import { Button } from "react-bootstrap";
import { NavLink } from "react-router";
import { BarChart, CashCoin, Display, Film, People, PersonCircle, Receipt, ShieldLock, Tags, TicketPerforated } from "react-bootstrap-icons";
import { ROLES, ROLE_LABELS } from "../../../auth/roles";
import { AuthContext } from "../../services/auth/auth.context";

const staffItems = [
    { path: "/admin/peliculas", label: "Películas", Icon: Film },
    { path: "/admin/generos", label: "Géneros", Icon: Tags },
    { path: "/admin/salas", label: "Salas", Icon: Display },
    { path: "/admin/ventas", label: "Ventas", Icon: CashCoin },
    { path: "/admin/reportes", label: "Reportes", Icon: BarChart },
    { path: "/admin/clientes", label: "Clientes", Icon: People },
];

const superAdminItems = [
    { path: "/admin/administradores", label: "Administradores", Icon: ShieldLock },
    { path: "/admin/cargos", label: "Cargos", Icon: Receipt },
];

const commonItems = [
    { path: "/cartelera", label: "Ver cartelera", Icon: TicketPerforated },
    { path: "/admin/perfil", label: "Mi perfil", Icon: PersonCircle },
];

const itemsFor = (role) => (role === ROLES.superAdmin
    ? [...staffItems, ...superAdminItems, ...commonItems]
    : [...staffItems, ...commonItems]);

const Sidebar = () => {
    const { user, handleUserLogout } = useContext(AuthContext);
    if (!user) return null;

    return (
        <aside className="sidebar flex-shrink-0">
            <div className="p-3 border-bottom text-center">
                <h2 className="h4 text-warning mb-1"><Film className="me-2" aria-hidden="true" />CinemAPI</h2>
                <span className="small text-secondary text-uppercase">{ROLE_LABELS[user.role] ?? user.role}</span>
            </div>

            <nav className="sidebar__nav">
                {itemsFor(user.role).map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
                        }
                    >
                        <item.Icon className="sidebar__icon" aria-hidden="true" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-3 border-top d-flex flex-column gap-2">
                <span className="fw-bold text-truncate">{user.name}</span>
                <span className="small text-secondary text-truncate">{user.email}</span>
                <Button variant="outline-danger" size="sm" onClick={handleUserLogout}>
                    Cerrar sesión
                </Button>
            </div>
        </aside>
    );
};

export default Sidebar;

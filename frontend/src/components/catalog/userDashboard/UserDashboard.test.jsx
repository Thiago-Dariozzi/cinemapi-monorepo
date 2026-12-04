import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastContainer } from "react-toastify";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROLES } from "../../../auth/roles";
import UserDashboard from "./UserDashboard";

const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
});

const noContent = () => new Response(null, { status: 204 });

const ana = { id: "u1", name: "Ana Pérez", email: "ana@mail.com", role: ROLES.client, isActive: true };
const beto = { id: "u2", name: "Beto Gómez", email: "beto@mail.com", role: ROLES.client, isActive: false };

const mockApi = (handlers) => vi.spyOn(globalThis, "fetch").mockImplementation((url, options = {}) => {
    const key = `${options.method ?? "GET"} ${new URL(url).pathname}`;
    const handler = handlers[key];
    return Promise.resolve(handler ? handler(new URL(url), options) : json({ title: "Not Found", status: 404 }, 404));
});

const getQueries = (fetchSpy) => fetchSpy.mock.calls
    .filter(([, options]) => (options?.method ?? "GET") === "GET")
    .map(([url]) => new URL(url).search);

const renderDashboard = (role = ROLES.client) => render(
    <>
        <UserDashboard role={role} />
        <ToastContainer />
    </>,
);

const cardOf = async (name) => (await screen.findByRole("heading", { name })).closest(".card");

describe("UserDashboard", () => {
    afterEach(() => vi.restoreAllMocks());

    it("lista los clientes con su email y su estado, y pide solo los del rol", async () => {
        const fetchSpy = mockApi({ "GET /user": () => json([ana, beto]) });
        renderDashboard();

        expect(screen.getByRole("heading", { level: 1, name: "Clientes" })).toBeInTheDocument();
        const anaCard = await cardOf("Ana Pérez");
        expect(within(anaCard).getByText("ana@mail.com")).toBeInTheDocument();
        expect(within(anaCard).getByText("Activo")).toBeInTheDocument();
        expect(within(await cardOf("Beto Gómez")).getByText("Dado de baja")).toBeInTheDocument();
        expect(getQueries(fetchSpy)).toEqual(["?role=Client"]);
    });

    it("en administradores usa sus textos", async () => {
        mockApi({ "GET /user": () => json([]) });
        renderDashboard(ROLES.admin);

        expect(screen.getByRole("heading", { level: 1, name: "Administradores" })).toBeInTheDocument();
        expect(await screen.findByText("Todavía no hay administradores.")).toBeInTheDocument();
        expect(screen.getByText("Agregar nuevo administrador")).toBeInTheDocument();
    });

    it("busca por nombre o email, avisa si nadie coincide y Limpiar vuelve a la lista completa", async () => {
        const user = userEvent.setup();
        const fetchSpy = mockApi({
            "GET /user": (url) => json(url.searchParams.get("search") ? [] : [ana]),
        });
        renderDashboard();
        await cardOf("Ana Pérez");

        await user.type(screen.getByLabelText("Buscar por nombre o email"), "  zzz  ");
        await user.click(screen.getByRole("button", { name: "Buscar" }));

        expect(await screen.findByText("Nadie coincide con \"zzz\".")).toBeInTheDocument();
        expect(getQueries(fetchSpy)).toContain("?role=Client&search=zzz");

        await user.click(screen.getByRole("button", { name: "Limpiar" }));

        expect(await cardOf("Ana Pérez")).toBeInTheDocument();
        expect(screen.getByLabelText("Buscar por nombre o email")).toHaveValue("");
        expect(screen.queryByRole("button", { name: "Limpiar" })).not.toBeInTheDocument();
    });

    it("crea el usuario con el rol de la pantalla", async () => {
        const user = userEvent.setup();
        const created = { id: "u3", name: "Carla Ruiz", email: "carla@mail.com", role: ROLES.admin, isActive: true };
        let users = [];
        const fetchSpy = mockApi({
            "GET /user": () => json(users),
            "POST /user": () => {
                users = [created];
                return json(created, 201);
            },
        });
        renderDashboard(ROLES.admin);
        await screen.findByText("Todavía no hay administradores.");

        await user.type(screen.getByLabelText("Nombre"), "Carla Ruiz");
        await user.type(screen.getByLabelText("Email"), "carla@mail.com");
        await user.type(screen.getByLabelText("Contraseña inicial"), "Clave-12345");
        await user.click(screen.getByRole("button", { name: "Guardar usuario" }));

        expect(await screen.findByText("Usuario creado correctamente")).toBeInTheDocument();
        expect(await cardOf("Carla Ruiz")).toBeInTheDocument();
        const [, post] = fetchSpy.mock.calls.find(([, options]) => options?.method === "POST");
        expect(JSON.parse(post.body)).toEqual({
            name: "Carla Ruiz",
            email: "carla@mail.com",
            password: "Clave-12345",
            role: ROLES.admin,
        });
    });

    it("da de baja con confirmación y después deja reactivar", async () => {
        const user = userEvent.setup();
        let isActive = true;
        mockApi({
            "GET /user": () => json([{ ...ana, isActive }]),
            "DELETE /user/u1": () => {
                isActive = false;
                return noContent();
            },
            "POST /user/u1/reactivate": () => {
                isActive = true;
                return noContent();
            },
        });
        renderDashboard();

        await user.click(within(await cardOf("Ana Pérez")).getByRole("button", { name: "Dar de baja" }));
        let dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Dar de baja a \"Ana Pérez\"?");
        await user.click(within(dialog).getByRole("button", { name: "Sí, dar de baja" }));

        expect(await screen.findByText("Usuario dado de baja")).toBeInTheDocument();
        const inactiveCard = await cardOf("Ana Pérez");
        expect(within(inactiveCard).getByText("Dado de baja")).toBeInTheDocument();
        expect(within(inactiveCard).queryByRole("button", { name: "Editar" })).not.toBeInTheDocument();

        await user.click(within(inactiveCard).getByRole("button", { name: "Reactivar" }));
        dialog = await screen.findByRole("dialog");
        expect(dialog).toHaveTextContent("¿Reactivar a \"Ana Pérez\"?");
        await user.click(within(dialog).getByRole("button", { name: "Sí, reactivar" }));

        expect(await screen.findByText("Usuario reactivado")).toBeInTheDocument();
        expect(within(await cardOf("Ana Pérez")).getByText("Activo")).toBeInTheDocument();
    });

    it("si la carga falla muestra el error y Reintentar vuelve a pedirlos", async () => {
        const user = userEvent.setup();
        let usersResponse = () => json({ title: "Error", status: 500 }, 500);
        mockApi({ "GET /user": () => usersResponse() });
        renderDashboard();

        expect(await screen.findByText("No se pudieron cargar los clientes.")).toBeInTheDocument();

        usersResponse = () => json([ana]);
        await user.click(screen.getByRole("button", { name: "Reintentar" }));

        expect(await cardOf("Ana Pérez")).toBeInTheDocument();
    });
});

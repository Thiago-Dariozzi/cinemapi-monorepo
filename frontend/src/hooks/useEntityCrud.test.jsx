import { act, renderHook, screen, waitFor } from "@testing-library/react";
import { ToastContainer } from "react-toastify";
import { describe, expect, it, vi } from "vitest";
import { useEntityCrud } from "./useEntityCrud";

const withToasts = ({ children }) => (
    <>
        {children}
        <ToastContainer />
    </>
);

const messages = { addSuccess: "Género creado correctamente" };

const renderCrud = (options) => renderHook(() => useEntityCrud({ messages, ...options }), { wrapper: withToasts });

describe("useEntityCrud", () => {
    it("carga la lista con fetchAll", async () => {
        const fetchAll = vi.fn().mockResolvedValue([{ id: "g1", name: "Drama" }]);
        const { result } = renderCrud({ fetchAll });

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.list).toEqual([{ id: "g1", name: "Drama" }]);
        expect(result.current.error).toBeNull();
    });

    it("si el alta sale bien suma el item a la lista y muestra el toast de éxito", async () => {
        const fetchAll = vi.fn().mockResolvedValue([{ id: "g1", name: "Drama" }]);
        const addFn = vi.fn().mockResolvedValue({ id: "g2", name: "Comedia" });
        const { result } = renderCrud({ fetchAll, addFn });
        await waitFor(() => expect(result.current.loading).toBe(false));

        await act(() => result.current.handleAdd({ name: "Comedia" }));

        expect(addFn).toHaveBeenCalledWith({ name: "Comedia" });
        expect(result.current.list).toEqual([{ id: "g2", name: "Comedia" }, { id: "g1", name: "Drama" }]);
        expect(await screen.findByText("Género creado correctamente")).toBeInTheDocument();
    });

    it("si el alta falla deja la lista igual, no muestra éxito y relanza el error", async () => {
        const fetchAll = vi.fn().mockResolvedValue([{ id: "g1", name: "Drama" }]);
        const addFn = vi.fn().mockRejectedValue(new Error("Ya existe un género con ese nombre"));
        const { result } = renderCrud({ fetchAll, addFn });
        await waitFor(() => expect(result.current.loading).toBe(false));

        await act(async () => {
            await expect(result.current.handleAdd({ name: "Drama" })).rejects.toThrow("Ya existe un género con ese nombre");
        });

        expect(result.current.list).toEqual([{ id: "g1", name: "Drama" }]);
        expect(screen.queryByText("Género creado correctamente")).not.toBeInTheDocument();
    });

    it("al editar mezcla lo enviado con el item y conserva lo que la api no devuelve", async () => {
        const fetchAll = vi.fn().mockResolvedValue([{ id: "u1", name: "Ana", email: "ana@cine.test", isActive: true }]);
        const updateFn = vi.fn().mockResolvedValue(null);
        const { result } = renderCrud({ fetchAll, updateFn, messages: { updateSuccess: "Usuario actualizado" } });
        await waitFor(() => expect(result.current.loading).toBe(false));

        await act(() => result.current.handleUpdate("u1", { id: "u1", name: "Ana María", email: "ana@cine.test" }));

        expect(result.current.list).toEqual([{ id: "u1", name: "Ana María", email: "ana@cine.test", isActive: true }]);
        expect(await screen.findByText("Usuario actualizado")).toBeInTheDocument();
    });

    it("si la carga falla deja el mensaje de error", async () => {
        const fetchAll = vi.fn().mockRejectedValue(new Error("Failed to fetch"));
        const { result } = renderCrud({ fetchAll, messages: { fetchError: "No se pudieron cargar los géneros." } });

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBe("No se pudieron cargar los géneros.");
        expect(result.current.list).toEqual([]);
    });
});

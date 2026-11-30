---
name: testing-react
description: Cómo testear el front de CinemAPI con Vitest y React Testing Library (configuración, hooks, componentes genéricos, capa api). Usar al crear o modificar tests del front, al corregir un bug de UI o al agregar comportamiento nuevo.
---

# Tests del frontend

## Setup (ya instalado)

Vitest + Testing Library + jsdom están en `frontend/package.json`. La configuración vive en `frontend/vite.config.js` → `test` (`environment: "jsdom"`, `setupFiles: "./src/test/setup.js"`, `include: ["src/**/*.test.{js,jsx}"]`), **sin globales**: `describe`, `it`, `expect` y `vi` se importan de `vitest`. `src/test/setup.js` carga `@testing-library/jest-dom/vitest` y limpia el DOM y `localStorage` después de cada test. Contexto completo: `brain/04-arquitectura/testing-frontend.md`.

## Qué testear primero

1. `src/components/ui/fieldInput/fieldInput.helpers.js` (`computeErrors`, `invalidFieldLabels`) y las `validate` de cada `<entidad>Fields.js` (funciones puras, fáciles).
2. `EntityForm`: no envía si es inválido, muestra errores al hacer blur, llama a `onSubmit` con el payload (`coerce`, `omitIfEmpty`), muestra el error que devuelve `onSubmit`.
3. `EntityCard`: modo edición, cancelar, confirmar borrado.
4. `useEntityCrud`: carga inicial, alta/edición/baja actualizan la lista, mensajes de error.
5. `api/httpClient.js`: arma la URL, lee `detail` de ProblemDetails, maneja 204.

## Convenciones

- Archivo al lado del código: `EntityForm.test.jsx`.
- Consultar como lo haría el usuario: `getByRole("button", { name: /guardar/i })`, `getByLabelText("Nombre")`. Evitar `container.querySelector` y test ids.
- Interacciones con `userEvent` (`const user = userEvent.setup(); await user.type(...)`).
- Mockear la red en el borde: `vi.spyOn(globalThis, "fetch")` para la capa api; para componentes/hook, pasar funciones falsas (`vi.fn().mockResolvedValue([...])`) en lugar de mockear módulos.
- Un comportamiento por test, nombres en español que describan el comportamiento: `it("no envía el formulario si el nombre está vacío", ...)`.

```jsx
it("muestra el error del backend cuando el alta falla", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error("Ya existe un género equivalente"));
    render(<EntityForm title="Nuevo" fields={genreFields} initialValues={{ name: "" }} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/nombre/i), "Acción");
    await user.click(screen.getByRole("button", { name: /guardar/i }));

    expect(await screen.findByText("Ya existe un género equivalente")).toBeInTheDocument();
});
```

## Regla

`npm run test` (corre `vitest run`, una sola vez) en verde es parte de la Definition of Done; `npm run test:watch` lo deja mirando. Los tests importan `describe/it/expect/vi` de `vitest` y el setup limpia el DOM y `localStorage` después de cada test. No borrar ni saltear tests para que pasen.

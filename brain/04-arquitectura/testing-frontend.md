---
tipo: arquitectura
descripcion: Cómo se testea frontend/ (Vitest + Testing Library + jsdom).
actualizado: 2026-12-01
---

# Testing del frontend

- CI: `.github/workflows/frontend.yml` corre lint, build y tests en cada PR que toca `frontend/` ([[FND-04]]).
- Configuración en `frontend/vite.config.js` → `test` (jsdom, `setupFiles: ./src/test/setup.js`), con el patrón `src/**/*.test.{js,jsx}`.
- **No hay globales:** `describe`, `it`, `expect` y `vi` se importan de `vitest`.
- Los tests van al lado del código (`Login.test.jsx` junto a `Login.jsx`). Cuando un componente pase a su carpeta camelCase, el test se muda con él.
- `setup.js` limpia el DOM y el `localStorage` después de cada test.
- Para simular el back se mockea `fetch` con `vi.spyOn(globalThis, "fetch")`, que devuelve `Response` reales (incluidos ProblemDetails). No se mockea la capa `api/` salvo que el test sea de un componente puro.
- Las búsquedas van por rol y texto visible (`getByRole`, `getByLabelText`), como las haría el usuario: así se testea también la accesibilidad.

## Qué cubren hoy (65 tests)

| Archivo | Qué verifica |
|---|---|
| `auth/Login.test.jsx` | Muestra el error del back, valida el email antes de llamar a la API y el mensaje cuando el servidor no responde |
| `auth/ProtectedRoute.test.jsx` | Redirección por rol y sesión vencida |
| `components/Purchases/SeatMap.test.jsx` | Selección de butacas, máximo 10 y butacas que se venden mientras se elige |
| `components/Purchases/PurchaseSummary.test.jsx` | Cálculo del subtotal, el cargo y el total (redondeo igual que el back) |
| `components/ui/notifications.test.jsx` | `successToast` y `errorToast` muestran el mensaje (con un `ToastContainer` renderizado en el test) |
| `components/Movies/MovieCard.test.jsx` | Validaciones de `movieFormFields` (fecha de estreno, URL, precio sugerido) y edición en la card |
| `components/ui/confirmModal/ConfirmModal.test.jsx` | Textos por defecto y propios, confirmar, cancelar, Escape y bloqueo mientras procesa |
| `components/ui/fieldInput/FieldInput.test.jsx` y `FieldInput.helpers.test.js` | Label asociado, error solo si el campo se tocó, select, checkbox; `computeErrors`, `invalidFieldLabels`, `firstInvalidField` |
| `components/ui/entityForm/EntityForm.test.jsx` y `EntityForm.helpers.test.js` | Foco en el primer campo inválido, payload con `coerce` y `omitIfEmpty`, `resetOnSuccess`, error del back; filas de campos |
| `components/ui/entityCard/EntityCard.test.jsx` | Editar, guardar, foco en el error, cancelar, y borrar y reactivar con `ConfirmModal` |

## Al migrar (tareas AUT, GEN, ENT y PAG)

- Si una tarea cambia cómo se ve algo (por ejemplo, un toast en lugar de un `<p>`), los tests se actualizan en la misma tarea. **No se borra un test para que pase.**
- Al pasar a `AuthContext`, los tests que escriben en `localStorage` (`signInAs`) se adaptan a la nueva key y renderizan con el provider.
- Las tareas que no tenían tests suman al menos uno del comportamiento que tocan (por ejemplo, `ConfirmModal` y `PageNotFound`).

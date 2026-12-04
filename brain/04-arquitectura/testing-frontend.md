---
tipo: arquitectura
descripcion: Cómo se testea frontend/ (Vitest + Testing Library + jsdom).
actualizado: 2026-12-04
---

# Testing del frontend

- CI: `.github/workflows/frontend.yml` corre lint, build y tests en cada PR que toca `frontend/` ([[FND-04]]).
- Configuración en `frontend/vite.config.js` → `test` (jsdom, `setupFiles: ./src/test/setup.js`), con el patrón `src/**/*.test.{js,jsx}`.
- **No hay globales:** `describe`, `it`, `expect` y `vi` se importan de `vitest`.
- Los tests van al lado del código (`Login.test.jsx` junto a `Login.jsx`). Cuando un componente pase a su carpeta camelCase, el test se muda con él.
- `setup.js` limpia el DOM y el `localStorage` después de cada test.
- Para simular el back se mockea `fetch` con `vi.spyOn(globalThis, "fetch")`, que devuelve `Response` reales (incluidos ProblemDetails). No se mockea la capa `api/` salvo que el test sea de un componente puro.
- Las búsquedas van por rol y texto visible (`getByRole`, `getByLabelText`), como las haría el usuario: así se testea también la accesibilidad.

## Qué cubren hoy (231 tests)

| Archivo | Qué verifica |
|---|---|
| `components/auth/login/Login.test.jsx` | Título sin emoji y link al registro; ingresa, guarda el token y lleva a la cartelera; muestra en un toast el error del back sin borrar lo escrito, el mensaje cuando el servidor no responde, y valida el email antes de llamar a la API |
| `components/auth/register/Register.test.jsx` y `authContainer/AuthContainer.test.jsx` | Contraseñas distintas o sin mayúscula no llaman a la API (y el campo describe la regla); el registro inicia la sesión y lleva a la cartelera; un 409 sale en un toast sin borrar lo escrito. `AuthContainer` muestra la marca y los `children` dentro de una `Card` ([[AUT-03]]) |
| `components/auth/protected/Protected.test.jsx` | Rutas anidadas en `<Route element={<Protected roles={...} />}>`: sin sesión va al login con `state.from` (ruta y query), cada rol entra solo a lo suyo (también la anidada de SuperAdmin dentro del staff), sin `roles` alcanza con la sesión y una sesión vencida cuenta como sin sesión ([[AUT-02]]) |
| `components/services/auth/AuthContextProvider.test.jsx` | Sesión desde el token guardado, token vencido, ingresar y salir, token en los pedidos y 401 que cierra la sesión avisando, vencimiento con timers falsos y cierre en otra pestaña (evento `storage`) |
| `components/catalog/genreDashboard/GenreDashboard.test.jsx` y `GenreDashboard.helpers.test.js` | La pantalla de Géneros contra un `fetch` falso por método y ruta: cantidad de películas por género, título sin emoji, carga, vacío, error con "Reintentar", alta con toast y formulario limpio, y baja con `ConfirmModal` ([[ENT-01]]); `countMoviesByGenre` |
| `components/catalog/screenDashboard/ScreenDashboard.test.jsx`, `screenCard/ScreenCard.helpers.test.js` y `screenFields.test.js` | Salas: distribución de cada sala sin badge de estado, vacío, error con "Reintentar", alta que arranca vacía, valida filas y butacas y manda números, y baja rechazada por el back (409) que deja la card ([[ENT-02]]); plurales de `screenLayoutLabel` y rangos de filas (1 a 26) y butacas (1 a 40) |
| `components/catalog/feeDashboard/FeeDashboard.test.jsx`, `feeCard/FeeCard.helpers.test.js` y `feeFields.test.js` | Cargos: `Badge` de vigente o no, aviso sin cargo vigente (y no con la lista vacía), vacío, error con "Reintentar", alta vigente que recarga la lista y desmarca al anterior, y baja con `ConfirmModal` con el nombre ([[ENT-03]]); descripción con porcentaje en formato es-AR y rangos y decimales de porcentaje y monto fijo |
| `components/catalog/userDashboard/UserDashboard.test.jsx` | Clientes y administradores: email y `Badge` "Activo" / "Dado de baja", que pide solo los del rol, textos de cada rol, búsqueda que manda `search` sin espacios, aviso "Nadie coincide" y "Limpiar", alta con el rol de la pantalla, baja y reactivación con `ConfirmModal` con el nombre, y error con "Reintentar" ([[ENT-04]]) |
| `components/billboard/billboardPage/BillboardPage.test.jsx` y `moviePoster/MoviePoster.test.jsx` | Cartelera contra un `fetch` falso: el género de la URL va al back sin validarlo, cards con género y duración que llevan a la ficha con `?dia=`, un día fuera de los próximos 7 se ignora, elegir un género lo marca y filtra, "Ver toda la cartelera" limpia los filtros, el error de géneros no tapa la cartelera y error con "Reintentar" ([[PAG-01]]); afiche con `alt`, respaldo sin emoji si no hay imagen o falla, y decorativo sin anunciarse |
| `components/billboard/movieDetailPage/MovieDetailPage.test.jsx` y `showtimeSlot/ShowtimeSlot.helpers.test.js` | Ficha contra un `fetch` falso y con `AuthContextProvider`: género, duración y estreno sin emoji; elegir un día y el de la URL; la función agotada no se compra; sin sesión "Comprar" va al login con la vuelta y el aviso, un cliente va a la compra y el staff ve el aviso sin botones; 404, sin funciones y fuera de cartelera ([[PAG-02]]); `seatsLabel` (agotada, últimas y libres) |
| `components/purchases/seatMap/SeatMap.test.jsx` | Selección de butacas, máximo 10 y butacas que se venden mientras se elige |
| `components/purchases/purchaseCard/PurchaseCard.test.jsx` | Estado en un `Badge`; cancelar pide `ConfirmModal` (nunca `window.confirm`), "Volver" no cancela y un error sale en un toast; sin poder cancelar se ve el aviso; el staff ve al cliente ([[PAG-04]]) |
| `components/catalog/externalMovieSearch/ExternalMovieSearch.test.jsx` y `catalog/newMovie/NewMovie.test.jsx` | Buscador de TMDB: no busca vacío, muestra la atribución, los resultados con año y póster, el aviso sin resultados y el error en un toast; al elegir una película se precarga el formulario con su detalle ([[BCK-12]]); el alta arranca con la duración vacía y usa los géneros que recibe ([[ENT-05]]) |
| `components/purchases/purchaseSummary/PurchaseSummary.test.jsx` y `PurchaseSummary.helpers.test.js` | Cálculo del subtotal, el cargo y el total (redondeo igual que el back); descripción del cargo con coma decimal y de las butacas elegidas |
| `components/purchases/purchasePage/PurchasePage.test.jsx` | Compra contra un `fetch` falso: título sin emoji, butacas ocupadas deshabilitadas, cargo en el resumen, `POST` con las butacas ordenadas, toast y paso a Mis entradas; un 409 sale en un toast y recarga el mapa; otro error conserva la selección; función fuera de venta, cargo que no carga y error del mapa con "Reintentar" ([[PAG-03]]) |
| `components/ui/notifications.test.jsx` | `successToast` y `errorToast` muestran el mensaje (con un `ToastContainer` renderizado en el test) |
| `components/catalog/movieDashboard/MovieDashboard.test.jsx`, `movieCard/MovieCard.test.jsx`, `MovieCard.helpers.test.js` y `movieFields.test.js` | Películas: películas, géneros y salas se piden una sola vez y las funciones una vez por película; vacío y error con "Reintentar"; la card con género, duración, precio con `formatMoney`, `Badge` de cartelera y el panel de funciones como hijo; edición con la fecha y el género cargados, foco en el error y borrado con `ConfirmModal` con el título ([[ENT-05]]); validaciones de fecha, URL, duración y precio sugerido |
| `components/catalog/movieShowtimes/MovieShowtimes.test.jsx` y `showtimeForm/ShowtimeForm.helpers.test.js` | Funciones de una película contra un `fetch` falso: 1 solo pedido, lista con sala, fecha y precio; alta tipeando en los `DatePicker` con el `POST` en hora local; aviso de superposición que frena el alta; campos marcados y foco en la sala; baja con `ConfirmModal`, también rechazada por el back (409); error con "Reintentar" ([[ENT-06]]). Validaciones, franja de 15 min de limpieza y bordes que se tocan sin chocar |
| `components/ui/confirmModal/ConfirmModal.test.jsx` | Textos por defecto y propios, confirmar, cancelar, Escape y bloqueo mientras procesa |
| `components/ui/fieldInput/FieldInput.test.jsx` y `FieldInput.helpers.test.js` | Label asociado, error solo si el campo se tocó, texto de ayuda (`helpText`) asociado con `aria-describedby`, select, checkbox; `computeErrors`, `invalidFieldLabels`, `firstInvalidField` |
| `components/ui/entityForm/EntityForm.test.jsx` y `EntityForm.helpers.test.js` | Con `plain` no arma su propia `Card`; foco en el primer campo inválido, payload con `coerce` y `omitIfEmpty`, `resetOnSuccess`, error del back en un toast; filas de campos |
| `components/ui/entityCard/EntityCard.test.jsx` | Editar, guardar, foco en el error, cancelar, y borrar y reactivar con `ConfirmModal`; si guardar o borrar falla, el error sale en un toast |
| `components/ui/entityGrid/EntityGrid.test.jsx`, `loadingState/`, `errorState/` y `emptyState/` | La grilla pone cada item en una `Col` de un `Row` (1, 2 y 3 columnas según el ancho); carga con `role="status"` y `Spinner`; error en un `Alert` con "Reintentar" solo si hay `onRetry`; vacío con título y `children` ([[GEN-04]]) |
| `components/ui/pageNotFound/PageNotFound.test.jsx` | Una ruta que no existe muestra el aviso de la cátedra, y el botón vuelve a la cartelera sin sesión o al panel del staff (renderiza `App` con el provider) |
| `helpers/validations.test.js` | `validateRequired`, `validateMaxLength`, `validateEmail` (vacío, sin arroba, sin dominio, con espacios) y `validatePassword` en los bordes (7, 8, 100 y 101 caracteres) y con o sin mayúscula y minúscula (también con ñ y tildes) |
| `api/httpClient.test.js` | Sin `VITE_API_URL` el módulo falla al cargar con un mensaje claro; con la variable, arma la URL del pedido (`vi.stubEnv`, `vi.stubGlobal("fetch")` y `vi.resetModules`) |
| `hooks/useEntityCrud.test.jsx` | Carga con `fetchAll`, alta que suma el item y muestra el toast de éxito, alta que falla (lista igual, sin toast de éxito, relanza el error), edición que mezcla lo enviado con el item y conserva `isActive`, y error de carga. Usa funciones falsas y un `ToastContainer` como `wrapper` de `renderHook` |

## Al migrar (tareas AUT, GEN, ENT y PAG)

- Si una tarea cambia cómo se ve algo (por ejemplo, un toast en lugar de un `<p>`), los tests se actualizan en la misma tarea. **No se borra un test para que pase.** Para ver un toast, el test renderiza un `ToastContainer` junto al componente (así se hizo en [[GEN-05]]) en lugar de mockear `notifications.js`.
- Desde [[AUT-01]] un test con sesión renderiza dentro de `AuthContextProvider` y guarda en `cinemapi-token` un token armado con `fakeToken()` de `src/test/fakeToken.js` (un JWT sin firma válida, que alcanza para `jwt-decode`).
- Las tareas que no tenían tests suman al menos uno del comportamiento que tocan (por ejemplo, `ConfirmModal` y `PageNotFound`).

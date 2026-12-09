---
tipo: arquitectura
descripcion: Endpoints reales de la API con su política, parámetros y DTOs. Verificado contra backend/WebApi/Controllers y backend/Application/DTOs.
actualizado: 2026-12-09
---

# Contrato de la API

- Base: `http://localhost:5288/api` en desarrollo (`VITE_API_URL`). CORS habilitado para `http://localhost:5173`.
- JSON en camelCase; los Ids son Guid.
- **Esta nota se verificó contra el código el 2026-11-30.** Si el código y la nota no coinciden, vale el código. En ese caso se corrige la nota en el mismo PR y nunca se supone un campo.

Cambiar una ruta, un verbo, un campo o un código de estado es un **cambio de contrato**: se pregunta antes, y se actualizan en el mismo PR el back, `frontend/src/api/` (y `mobile/` si lo usa) y esta nota ([[backend]]).

## Errores

Todos salen como **ProblemDetails** ([[0029-errores-con-resultados-y-problem]]): el servicio devuelve un `ServiceResult` y el controller responde con `Problem(detail, statusCode)`. El mensaje para el usuario va en `detail`, y las validaciones de 400 traen `errors: { campo: [mensajes] }`. El front los lee con `readApiError` y expone `err.status`.

| Código | Cuándo |
|---|---|
| 400 | Validación del DTO, `ServiceResult.InvalidReference` (una referencia del body no existe o está dada de baja), `ServiceResult.BadRequest` (otra regla de negocio) |
| 401 | Sin token o con token vencido, login fallido (`ServiceResult.Unauthorized`) |
| 403 | Política del endpoint o `ServiceResult.Forbidden` (reglas que dependen del dato) |
| 404 | `ServiceResult.NotFound`, o una ruta que no existe (sin `detail`) |
| 409 | `ServiceResult.Conflict` (butaca vendida, superposición de funciones, email duplicado…) |
| 503 | `ServiceResult.Unavailable`: TMDB falló, no respondió o el circuito está abierto ([[0031-api-externa-tmdb-con-polly]]) |

## Endpoints

Columna **Acceso**:
- **Público**: `[AllowAnonymous]`.
- **Auth**: cualquier usuario con sesión.
- **Staff**, **SuperAdmin** y **Client**: según la política del endpoint.

### Salud — `/api/health`

| Verbo y ruta | Acceso | Body → Respuesta |
|---|---|---|
| `GET /api/health` | Público | → 200 `Healthy` (`text/plain`) mientras la API está levantada. Es `MapHealthChecks` de ASP.NET Core, sin controller y sin chequear la base. Responde a cualquier verbo, pero se usa con GET ([[BCK-03]]) |

### Auth — `/api/auth`

| Verbo y ruta | Acceso | Body → Respuesta |
|---|---|---|
| `POST /register` | Público | `{ name, email, password }` → 201 `AuthResponse`. Crea siempre un `Client` |
| `POST /login` | Público | `{ email, password }` → `AuthResponse` = `{ token, expiresAt, user: UserResponse }` |
| `GET /me` | Auth | → `UserResponse` |
| `PUT /me` | Auth | `{ name }` → 204 |
| `PUT /password` | Auth | `{ currentPassword, newPassword }` → 204 |

La contraseña de `register`, `PUT /password` y `POST /api/user` tiene entre 8 y 100 caracteres, con al menos una mayúscula y una minúscula; si no, 400 con el mensaje en `errors` ([[reglas-de-usuarios-y-roles]]).

### Películas — `/api/movie`

| Verbo y ruta | Acceso | Notas |
|---|---|---|
| `GET /` | Público | Todas las activas → `MovieResponse[]` |
| `GET /active?genreId=&date=` | Público | Cartelera: en cartelera y, con `date` (`yyyy-MM-dd`), solo las que tienen funciones ese día |
| `GET /{id}` | Público | → `MovieResponse` |
| `GET /{id}/showtimes` | Público | Funciones futuras por día con butacas libres → `ShowtimeDayResponse[]` = `{ date, showtimes: [{ id, startTime, screenId, screenName, price, totalSeats, availableSeats }] }` |
| `GET /genre/{genreId}` · `GET /title/{title}` | Público | Búsquedas → `MovieResponse[]` |
| `GET /external?title=` | Staff | Búsqueda en TMDB, hasta 10 resultados → `ExternalMovieResponse[]` sin `durationMinutes`. Título con menos de 2 letras → 400; TMDB no responde → 503 ([[0031-api-externa-tmdb-con-polly]]) |
| `GET /external/{externalId}` | Staff | Detalle de TMDB, con la duración → `ExternalMovieResponse`. TMDB no la tiene → 404; no responde → 503 |
| `POST /` | Staff | `CreateMovieRequest` → 201 `MovieResponse` |
| `PUT /{id}` | Staff | `UpdateMovieRequest` → 204 |
| `DELETE /{id}` | Staff | Baja lógica → 204 |

`MovieResponse` = `{ id, title, synopsis?, durationMinutes, genreId, imageUrl, releaseDate, suggestedPrice?, isShowing, isActive }`.
`Create/UpdateMovieRequest` = `{ title, synopsis?, durationMinutes, genreId, imageUrl?, releaseDate, suggestedPrice?, isShowing }`.
`ExternalMovieResponse` = `{ externalId, title, synopsis?, durationMinutes?, releaseDate? (yyyy-MM-dd), imageUrl? }`.

### Géneros — `/api/genre` · Salas — `/api/screen`

| Verbo y ruta | Acceso | Notas |
|---|---|---|
| `GET /` · `GET /{id}` | Público | `GenreResponse` = `{ id, name, isActive }` · `ScreenResponse` = `{ id, name, rows, seatsPerRow, capacity, isActive }` |
| `POST /` | Staff | Género `{ name }` · Sala `{ name, rows, seatsPerRow }` → 201 |
| `PUT /{id}` | Staff | El mismo body → 204 |
| `DELETE /{id}` | Staff | Baja lógica → 204 (una sala con funciones próximas → 409) |

### Funciones — `/api/showtime`

| Verbo y ruta | Acceso | Notas |
|---|---|---|
| `GET /` · `GET /{id}` | Público | `ShowtimeResponse` = `{ id, movieId, screenId, startTime, price, isActive }` |
| `GET /upcoming?movieId=` | Público | Funciones que no empezaron |
| `GET /movie/{movieId}` | Público | Funciones de una película |
| `GET /screen/{screenId}?date=` | Público | Ocupación de la sala ese día (`date` obligatorio) |
| `GET /{id}/seats` | Público | `SeatMapResponse` = `{ showtimeId, movieId, movieTitle, screenId, screenName, startTime, price, rows, seatsPerRow, isOnSale, takenSeats: [{ row, number }] }` |
| `POST /` | Staff | `{ movieId, screenId, startTime, price }` → 201 (horario que ya pasó → 400, superposición → 409) |
| `PUT /{id}` | Staff | El mismo body → 204 (con entradas vendidas no cambia hora, sala ni película; un horario nuevo que ya pasó → 400) |
| `DELETE /{id}` | Staff | → 204 (con entradas vendidas → 409) |

### Compras — `/api/purchase`

| Verbo y ruta | Acceso | Notas |
|---|---|---|
| `GET /?movieId=&showtimeId=&from=&to=&status=` | Staff | Ventas → `PurchaseResponse[]` |
| `GET /mine` | Client | Compras propias |
| `GET /{id}` | Auth | Una compra (el cliente solo ve las suyas) |
| `POST /` | Client | `{ showtimeId, seats: [{ row, number }] }` → 201 `PurchaseResponse` |
| `POST /mine/{id}/cancel` | Client | → `PurchaseResponse` |
| `POST /{id}/cancel` | Staff | → `PurchaseResponse` |

`PurchaseResponse` = `{ id, userId, userName, userEmail, showtimeId, startTime, movieId, movieTitle, screenId, screenName, createdAt, subtotal, feeAmount, total, status, cancelledAt?, canCancel, tickets: [{ id, row, number, price }] }`.

### Cargos — `/api/fee`

| Verbo y ruta | Acceso | Notas |
|---|---|---|
| `GET /current` | Auth | Cargo vigente o vacío → `FeeResponse` = `{ id, name, percentage, fixedAmount, isCurrent, isActive }` |
| `GET /` · `GET /{id}` | SuperAdmin | — |
| `POST /` · `PUT /{id}` | SuperAdmin | `{ name, percentage, fixedAmount, isCurrent }` |
| `DELETE /{id}` | SuperAdmin | Baja lógica |

### Usuarios — `/api/user` (Staff, filtrado por rol según [[reglas-de-usuarios-y-roles]])

| Verbo y ruta | Notas |
|---|---|
| `GET /?role=&search=` | `UserResponse[]` = `{ id, name, email, role, isActive }`; incluye a los dados de baja |
| `GET /{id}` | — |
| `POST /` | `{ name, email, password, role? }` |
| `PUT /{id}` | `{ name, email, role? }`, sin `password` |
| `DELETE /{id}` | Baja lógica |
| `POST /{id}/reactivate` | — |

### Reportes — `/api/reports` (Staff)

| Verbo y ruta | Respuesta |
|---|---|
| `GET /sales?from=&to=` | `{ from, to, purchases, ticketsSold, ticketsCancelled, ticketRevenue, feesCollected, totalRevenue, byMovie: [{ movieId, movieTitle, purchases, ticketsSold, ticketRevenue, feesCollected, totalRevenue }] }` |
| `GET /occupancy?date=` | `{ date, totalSeats, soldSeats, occupancyPercentage, showtimes: [{ showtimeId, startTime, movieId, movieTitle, screenId, screenName, totalSeats, soldSeats, occupancyPercentage }] }` |

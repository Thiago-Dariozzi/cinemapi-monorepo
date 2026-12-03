---
tipo: producto
descripcion: Términos del dominio en español y cómo se llaman en el código (backend, frontend y API).
actualizado: 2026-12-03
---

# Glosario

En la UI y en la documentación se usa el término en español; en el código, el nombre en inglés de la tabla. Un término nuevo se agrega acá antes de usarlo en el código.

| Término (UI) | En el código | Qué es | Ojo con |
|---|---|---|---|
| Película | `Movie` | Título del catálogo con duración, género, afiche, sinopsis, fecha de estreno y precio sugerido | — |
| En cartelera | `Movie.IsShowing` | La película se puede programar y comprar. Es un dato de negocio editable | **No** es la baja lógica (`IsActive`) |
| Precio sugerido | `Movie.SuggestedPrice` | Valor que se precarga al crear una función | El precio real es el de la función |
| Fecha de estreno | `Movie.ReleaseDate` | Obligatoria en el alta y en la edición | — |
| Género | `Genre` | Categoría de la película. El nombre es único | — |
| Sala | `Screen` | Rectángulo de `Rows` × `SeatsPerRow` butacas (máximo 26 × 40) | No hay pasillos ni butacas faltantes |
| Capacidad | `Screen.Capacity` | `Rows × SeatsPerRow`, calculada | No se guarda |
| Butaca | `Seat` (`row`, `number`) | Se identifica por fila (1 = "A") y número. En la UI: "A5" (`utils/seats.js`) | La fila viaja como número |
| Función | `Showtime` | Una película en una sala a una hora, con su precio | Ocupa la duración + 15 min de limpieza (`CleaningBufferMinutes`) |
| Mapa de butacas | `SeatMap` (`GET /api/showtime/{id}/seats`) | La sala de una función con las butacas tomadas | — |
| Compra | `Purchase` | Varias butacas de una misma función. Guarda subtotal, cargo y total al comprar | Estados `Confirmed` / `Cancelled` |
| Entrada | `Ticket` | Una butaca dentro de una compra, con el precio de ese momento | El `Ticket` suelto del modelo viejo ya no existe |
| Cargo por servicio | `Fee` | Porcentaje del subtotal + monto fijo **por compra** | — |
| Vigente | `Fee.IsCurrent` | El cargo que se aplica a las compras nuevas. Hay a lo sumo uno | **No** es `IsActive` |
| Baja lógica / dado de baja | `IsActive = false` | Todas las entidades. Se oculta con un filtro global | Nada se borra de verdad ([[0007-baja-logica-con-isactive]]) |
| Reactivar | `POST /api/user/{id}/reactivate` | Vuelve a activar un usuario dado de baja | Solo usuarios |
| Usuario | `User` | Cuenta con nombre, email único y rol | — |
| Cliente | rol `Client` | Se registra solo, compra y ve lo suyo | — |
| Administrador | rol `Admin` | Staff: catálogo, ventas, reportes y clientes | — |
| Superadministrador | rol `SuperAdmin` | Todo lo del Admin + administradores + cargos | En la UI se muestra "Superadministrador" (`ROLE_LABELS`) |
| Staff | `STAFF_ROLES` / política `Staff` | Admin + SuperAdmin | — |
| Cartelera | `Billboard` (`/cartelera`) | Pantalla pública con las películas en cartelera | — |
| Mis entradas | `MyPurchases` (`/panel/mis-entradas`) | Compras del cliente: próximas y pasadas | — |
| Ventas | `SalesPage` (`/admin/ventas`) | Todas las compras, con filtros, para el staff | — |
| Reporte de ventas | `SalesReport` (`GET /api/reports/sales`) | Totales por período y por película | Lo calcula el back |
| Reporte de ocupación | `OccupancyReport` (`GET /api/reports/occupancy`) | Vendidas / capacidad por función de un día | — |
| Sesión | `AuthContext` (`components/services/auth/`) | Token (key `cinemapi-token`) + datos del usuario logueado, que salen del token | Ver [[0014-front-auth-con-context-y-jwt-decode]] |

---
id: REV-03
titulo: "Revisar archivo por archivo: backend/Application/DTOs"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 71
archivos: ["backend/Application/DTOs"]
actualizado: 2026-12-02
---

# REV-03 — Revisar archivo por archivo: backend/Application/DTOs

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/Application/DTOs` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `backend/Application/DTOs/Auth/AuthResponse.cs`
- [ ] `backend/Application/DTOs/Auth/ChangePasswordRequest.cs`
- [ ] `backend/Application/DTOs/Auth/LoginRequest.cs`
- [ ] `backend/Application/DTOs/Auth/RegisterRequest.cs`
- [ ] `backend/Application/DTOs/Auth/UpdateProfileRequest.cs`
- [ ] `backend/Application/DTOs/Fees/CreateFeeRequest.cs`
- [ ] `backend/Application/DTOs/Fees/FeeResponse.cs`
- [ ] `backend/Application/DTOs/Fees/UpdateFeeRequest.cs`
- [ ] `backend/Application/DTOs/Genres/CreateGenreRequest.cs`
- [ ] `backend/Application/DTOs/Genres/GenreResponse.cs`
- [ ] `backend/Application/DTOs/Genres/UpdateGenreRequest.cs`
- [ ] `backend/Application/DTOs/Movies/CreateMovieRequest.cs`
- [ ] `backend/Application/DTOs/Movies/MovieResponse.cs`
- [ ] `backend/Application/DTOs/Movies/UpdateMovieRequest.cs`
- [ ] `backend/Application/DTOs/Purchases/CreatePurchaseRequest.cs`
- [ ] `backend/Application/DTOs/Purchases/PurchaseResponse.cs`
- [ ] `backend/Application/DTOs/Purchases/PurchaseSearchRequest.cs`
- [ ] `backend/Application/DTOs/Purchases/PurchaseTicketResponse.cs`
- [ ] `backend/Application/DTOs/Purchases/SeatRequest.cs`
- [ ] `backend/Application/DTOs/Reports/MovieSalesResponse.cs`
- [ ] `backend/Application/DTOs/Reports/OccupancyReportRequest.cs`
- [ ] `backend/Application/DTOs/Reports/OccupancyReportResponse.cs`
- [ ] `backend/Application/DTOs/Reports/SalesReportRequest.cs`
- [ ] `backend/Application/DTOs/Reports/SalesReportResponse.cs`
- [ ] `backend/Application/DTOs/Reports/ShowtimeOccupancyResponse.cs`
- [ ] `backend/Application/DTOs/Screens/CreateScreenRequest.cs`
- [ ] `backend/Application/DTOs/Screens/ScreenResponse.cs`
- [ ] `backend/Application/DTOs/Screens/UpdateScreenRequest.cs`
- [ ] `backend/Application/DTOs/Showtimes/CreateShowtimeRequest.cs`
- [ ] `backend/Application/DTOs/Showtimes/SeatMapResponse.cs`
- [ ] `backend/Application/DTOs/Showtimes/SeatResponse.cs`
- [ ] `backend/Application/DTOs/Showtimes/ShowtimeAvailabilityResponse.cs`
- [ ] `backend/Application/DTOs/Showtimes/ShowtimeDayResponse.cs`
- [ ] `backend/Application/DTOs/Showtimes/ShowtimeResponse.cs`
- [ ] `backend/Application/DTOs/Showtimes/UpdateShowtimeRequest.cs`
- [ ] `backend/Application/DTOs/Users/CreateUserRequest.cs`
- [ ] `backend/Application/DTOs/Users/UpdateUserRequest.cs`
- [ ] `backend/Application/DTOs/Users/UserResponse.cs`

## Archivos

- `backend/Application/DTOs`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- PR:

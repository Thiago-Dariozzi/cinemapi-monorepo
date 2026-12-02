---
id: REV-01
titulo: "Revisar archivo por archivo: backend/Domain"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 69
archivos: ["backend/Domain"]
actualizado: 2026-12-02
---

# REV-01 — Revisar archivo por archivo: backend/Domain

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/Domain` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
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

- [ ] `backend/Domain/Domain.csproj`
- [ ] `backend/Domain/Entities/Fee.cs`
- [ ] `backend/Domain/Entities/Genre.cs`
- [ ] `backend/Domain/Entities/Movie.cs`
- [ ] `backend/Domain/Entities/Purchase.cs`
- [ ] `backend/Domain/Entities/PurchaseStatus.cs`
- [ ] `backend/Domain/Entities/Roles.cs`
- [ ] `backend/Domain/Entities/Screen.cs`
- [ ] `backend/Domain/Entities/Showtime.cs`
- [ ] `backend/Domain/Entities/Ticket.cs`
- [ ] `backend/Domain/Entities/User.cs`
- [ ] `backend/Domain/Exceptions/BusinessRuleException.cs`
- [ ] `backend/Domain/Exceptions/ConflictException.cs`
- [ ] `backend/Domain/Exceptions/DomainException.cs`
- [ ] `backend/Domain/Exceptions/FeeConflictException.cs`
- [ ] `backend/Domain/Exceptions/ForbiddenException.cs`
- [ ] `backend/Domain/Exceptions/GenreConflictException.cs`
- [ ] `backend/Domain/Exceptions/InvalidCredentialsException.cs`
- [ ] `backend/Domain/Exceptions/InvalidReferenceException.cs`
- [ ] `backend/Domain/Exceptions/NotFoundException.cs`
- [ ] `backend/Domain/Exceptions/PurchaseConflictException.cs`
- [ ] `backend/Domain/Exceptions/ScreenConflictException.cs`
- [ ] `backend/Domain/Exceptions/SeatConflictException.cs`
- [ ] `backend/Domain/Exceptions/ShowtimeConflictException.cs`
- [ ] `backend/Domain/Exceptions/UniqueConstraintConflictException.cs`
- [ ] `backend/Domain/Exceptions/UserConflictException.cs`
- [ ] `backend/Domain/Interfaces/IBaseRepository.cs`
- [ ] `backend/Domain/Interfaces/IEntity.cs`
- [ ] `backend/Domain/Interfaces/IFeeRepository.cs`
- [ ] `backend/Domain/Interfaces/IGenreRepository.cs`
- [ ] `backend/Domain/Interfaces/IMovieRepository.cs`
- [ ] `backend/Domain/Interfaces/IPurchaseRepository.cs`
- [ ] `backend/Domain/Interfaces/IReportRepository.cs`
- [ ] `backend/Domain/Interfaces/IScreenRepository.cs`
- [ ] `backend/Domain/Interfaces/IShowtimeRepository.cs`
- [ ] `backend/Domain/Interfaces/ITicketRepository.cs`
- [ ] `backend/Domain/Interfaces/IUserRepository.cs`
- [ ] `backend/Domain/Models/MovieSalesStat.cs`
- [ ] `backend/Domain/Models/PurchaseDetails.cs`
- [ ] `backend/Domain/Models/PurchaseFilter.cs`
- [ ] `backend/Domain/Models/Seat.cs`
- [ ] `backend/Domain/Models/ShowtimeOccupancy.cs`
- [ ] `backend/Domain/Models/ShowtimeSeatsStat.cs`

## Archivos

- `backend/Domain`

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

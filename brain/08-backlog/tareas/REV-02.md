---
id: REV-02
titulo: "Revisar archivo por archivo: backend/Application (sin DTOs)"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 70
archivos: ["backend/Application"]
actualizado: 2026-12-02
---

# REV-02 — Revisar archivo por archivo: backend/Application (sin DTOs)

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/Application` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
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

- [ ] `backend/Application/Application.csproj`
- [ ] `backend/Application/DependencyInjection.cs`
- [ ] `backend/Application/Interfaces/IAuthService.cs`
- [ ] `backend/Application/Interfaces/ICurrentUser.cs`
- [ ] `backend/Application/Interfaces/IFeeService.cs`
- [ ] `backend/Application/Interfaces/IGenreService.cs`
- [ ] `backend/Application/Interfaces/IMovieService.cs`
- [ ] `backend/Application/Interfaces/IPasswordHasher.cs`
- [ ] `backend/Application/Interfaces/IPurchaseService.cs`
- [ ] `backend/Application/Interfaces/IReportService.cs`
- [ ] `backend/Application/Interfaces/IScreenService.cs`
- [ ] `backend/Application/Interfaces/IShowtimeService.cs`
- [ ] `backend/Application/Interfaces/ITokenGenerator.cs`
- [ ] `backend/Application/Interfaces/IUnitOfWork.cs`
- [ ] `backend/Application/Interfaces/IUserService.cs`
- [ ] `backend/Application/Mappings/FeeMappings.cs`
- [ ] `backend/Application/Mappings/GenreMappings.cs`
- [ ] `backend/Application/Mappings/MovieMappings.cs`
- [ ] `backend/Application/Mappings/PurchaseMappings.cs`
- [ ] `backend/Application/Mappings/ScreenMappings.cs`
- [ ] `backend/Application/Mappings/ShowtimeMappings.cs`
- [ ] `backend/Application/Mappings/UserMappings.cs`
- [ ] `backend/Application/Services/AuthService.cs`
- [ ] `backend/Application/Services/CinemaClock.cs`
- [ ] `backend/Application/Services/DateRules.cs`
- [ ] `backend/Application/Services/FeeService.cs`
- [ ] `backend/Application/Services/GenreService.cs`
- [ ] `backend/Application/Services/MovieService.cs`
- [ ] `backend/Application/Services/PurchaseService.cs`
- [ ] `backend/Application/Services/ReportService.cs`
- [ ] `backend/Application/Services/ScreenService.cs`
- [ ] `backend/Application/Services/SeatLabels.cs`
- [ ] `backend/Application/Services/ServiceResult.cs`
- [ ] `backend/Application/Services/ServiceResultOfT.cs`
- [ ] `backend/Application/Services/ShowtimeService.cs`
- [ ] `backend/Application/Services/UserRules.cs`
- [ ] `backend/Application/Services/UserService.cs`

## Archivos

- `backend/Application`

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

---
id: REV-04
titulo: "Revisar archivo por archivo: backend/Infrastructure"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 72
archivos: ["backend/Infrastructure"]
actualizado: 2026-12-02
---

# REV-04 — Revisar archivo por archivo: backend/Infrastructure

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/Infrastructure` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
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

- [ ] `backend/Infrastructure/CinemAPIContext.cs`
- [ ] `backend/Infrastructure/Configurations/FeeConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/GenreConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/MovieConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/PurchaseConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/ScreenConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/ShowtimeConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/TicketConfiguration.cs`
- [ ] `backend/Infrastructure/Configurations/UserConfiguration.cs`
- [ ] `backend/Infrastructure/Data/DataInitializer.cs`
- [ ] `backend/Infrastructure/Data/DataInitializerLog.cs`
- [ ] `backend/Infrastructure/Data/DbSeeder.cs`
- [ ] `backend/Infrastructure/DependencyInjection.cs`
- [ ] `backend/Infrastructure/Infrastructure.csproj`
- [ ] `backend/Infrastructure/Repositories/BaseRepository.cs`
- [ ] `backend/Infrastructure/Repositories/FeeRepository.cs`
- [ ] `backend/Infrastructure/Repositories/GenreRepository.cs`
- [ ] `backend/Infrastructure/Repositories/MovieRepository.cs`
- [ ] `backend/Infrastructure/Repositories/PurchaseRepository.cs`
- [ ] `backend/Infrastructure/Repositories/ReportRepository.cs`
- [ ] `backend/Infrastructure/Repositories/ScreenRepository.cs`
- [ ] `backend/Infrastructure/Repositories/ShowtimeRepository.cs`
- [ ] `backend/Infrastructure/Repositories/TicketRepository.cs`
- [ ] `backend/Infrastructure/Repositories/UserRepository.cs`
- [ ] `backend/Infrastructure/Security/ClaimNames.cs`
- [ ] `backend/Infrastructure/Security/HttpCurrentUser.cs`
- [ ] `backend/Infrastructure/Security/JwtOptions.cs`
- [ ] `backend/Infrastructure/Security/JwtTokenGenerator.cs`
- [ ] `backend/Infrastructure/Security/PasswordHasherAdapter.cs`
- [ ] `backend/Infrastructure/Security/Policies.cs`
- [ ] `backend/Infrastructure/Security/SecurityServiceCollectionExtensions.cs`

## Archivos

- `backend/Infrastructure`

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

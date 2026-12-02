---
id: REV-06
titulo: "Revisar archivo por archivo: backend/CinemAPI.Tests"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 74
archivos: ["backend/CinemAPI.Tests"]
actualizado: 2026-12-02
---

# REV-06 — Revisar archivo por archivo: backend/CinemAPI.Tests

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/CinemAPI.Tests` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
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

- [ ] `backend/CinemAPI.Tests/Application/DependencyInjectionTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/AuthServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/FeeServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/GenreServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/MovieServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/PurchaseServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/ReportServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/ScreenServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/ShowtimeServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Application/Services/UserServiceTests.cs`
- [ ] `backend/CinemAPI.Tests/Architecture/ContractTests.cs`
- [ ] `backend/CinemAPI.Tests/Architecture/LayerDependencyTests.cs`
- [ ] `backend/CinemAPI.Tests/CinemAPI.Tests.csproj`
- [ ] `backend/CinemAPI.Tests/Fakes/FakeRepositories.cs`
- [ ] `backend/CinemAPI.Tests/Fakes/FakeSecurity.cs`
- [ ] `backend/CinemAPI.Tests/Fakes/FakeUnitOfWork.cs`
- [ ] `backend/CinemAPI.Tests/Fakes/FixedTimeProvider.cs`
- [ ] `backend/CinemAPI.Tests/Fakes/InMemoryRepository.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/MigrationTests.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/PasswordHasherAdapterTests.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/PurchaseIntegrationTests.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/ReportIntegrationTests.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/RepositoryIntegrationTests.cs`
- [ ] `backend/CinemAPI.Tests/Infrastructure/SqlServerDatabaseFixture.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/ApiFixture.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/AppSettingsTests.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/AuthorizationTests.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/GlobalExceptionHandlerTests.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/MovieApiTests.cs`
- [ ] `backend/CinemAPI.Tests/WebApi/PurchaseApiTests.cs`

## Archivos

- `backend/CinemAPI.Tests`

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

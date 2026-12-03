---
id: BCK-04
titulo: "Tests categorizados con Trait y reporte de cobertura"
epica: BCK
tipo: chore
estado: en revision
depende_de: [BCK-01]
orden: 49
archivos: ["backend/CinemAPI.Tests/", "brain/04-arquitectura/testing-backend.md", ".claude/skills/testing-dotnet/SKILL.md"]
actualizado: 2026-12-03
---

# BCK-04 — Tests categorizados con Trait y reporte de cobertura

Épica: [[BCK]]

## Descripción

La cátedra categoriza los tests con `[Trait("Category", "Unit" | "Integration" | "E2E")]` y mide la cobertura con `coverlet` + `reportgenerator` (§10). Hoy no hay ningún `Trait`. Además, con las categorías se pueden correr solo los unitarios donde no hay LocalDB (por ejemplo, en la nube).

## Criterios de aceptación

- [x] Cada clase de test con su `Trait`: `Application/` y `Architecture/` → `Unit`; `Infrastructure/` (LocalDB) → `Integration`; `WebApi/` con `WebApplicationFactory` → `E2E`.
- [x] `dotnet test CinemAPI.slnx --filter Category=Unit` corre solo los unitarios, documentado en [[testing-backend]] y en la skill `testing-dotnet`.
- [x] Cobertura documentada: `dotnet test --collect:"XPlat Code Coverage"` y `reportgenerator` (como herramienta local, ver [[BCK-02]]).
- [x] Los nombres de test siguen `Metodo_Escenario_ResultadoEsperado` y al objeto bajo prueba se lo llama `_sut` (hoy ya es así; se corrige lo que no).
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/CinemAPI.Tests/`
- `brain/04-arquitectura/testing-backend.md`
- `.claude/skills/testing-dotnet/SKILL.md`

## Reglas

- [[catedra-backend]] §10
- [[dotnet-oficial]] (nombres de tests)

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-04.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/05-catedra/catedra-backend.md` (§10)
- `brain/05-catedra/dotnet-oficial.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/backend.md`
- `brain/04-arquitectura/stack.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet build CinemAPI.slnx`: 0 advertencias, 0 errores.
- `dotnet format CinemAPI.slnx --verify-no-changes`: sin cambios.
- `dotnet test CinemAPI.slnx`: 369 de 369 en verde (368 de antes más uno que se separó en dos), contra SQL Server en Linux con la cadena de conexión cambiada solo para correrlos (no se commitea).
- `--list-tests` por categoría: `Unit` 212, `Integration` 27, `E2E` 130; suman 369, así que ninguna clase quedó sin `Trait`.
- `dotnet test CinemAPI.slnx --filter Category=Unit` con SQL Server **apagado**: 212 de 212 en verde.
- Cobertura: `dotnet test --collect:"XPlat Code Coverage"` y `dotnet reportgenerator ...` generan `CoverageReport/` (84,3 % de líneas, 54,7 % de ramas, contando las migraciones). `git status --ignored` muestra `TestResults/` y `CoverageReport/` ignorados.
- Script sobre todos los `[Fact]` y `[Theory]`: todos tienen tres partes, salvo los de `RepositoryIntegrationTests` y `PurchaseIntegrationTests`, que anteponen la clase. Las clases de servicios tienen `_sut`.
- No verificado: la corrida con LocalDB en Windows (la hace el CI).

### Revisión rápida

1. Desde `backend/`, correr `dotnet test CinemAPI.slnx --filter Category=Unit` y ver que corren 212 tests.
2. Correr los tres comandos de cobertura de [[testing-backend]] y abrir `CoverageReport/index.html`.
3. Mirar `CinemAPI.Tests/Infrastructure/TmdbHandlerTests.cs` (está en `Infrastructure/` pero es `Unit`) y `CinemAPI.Tests/Application/Services/UserServiceTests.cs` (nombres renombrados).
4. Mirar `brain/04-arquitectura/testing-backend.md` (secciones Categorías, Cobertura y Nombres).

## Notas

- La cátedra instala `reportgenerator` como herramienta global; con [[BCK-02]] va al manifiesto local.
- La categoría sale de lo que usa el test, no de la carpeta: `PasswordHasherAdapterTests` y `TmdbHandlerTests` (en `Infrastructure/`, sin base) y `AppSettingsTests` y `DependencyInjectionTests` (sin base ni `WebApplicationFactory`) son `Unit`. Así `--filter Category=Unit` corre todo lo que anda sin LocalDB.
- `reportgenerator` 5.6.2 quedó en `backend/.config/dotnet-tools.json`; `CoverageReport/` se sumó al `.gitignore` del back (`TestResults/` ya estaba).
- Se renombraron 75 tests a `Metodo_Escenario_ResultadoEsperado` (los "pero..." quedan dentro del resultado) y `GetSchedule_OfAMovieNotShowing_IsEmpty_AndOfAMissingMovie_FailsNotFound` se separó en dos, porque probaba dos cosas sin relación. En los de integración que prueban varias clases se mantiene la clase adelante.
- `brain/_fuentes/backend-defensa.md` nombra `ConcurrentPurchasesOfTheSameSeat_OnlyOneSucceeds`, que ahora es `Create_WithConcurrentBuyersOfTheSameSeat_OnlyOneSucceeds`; `_fuentes` no se edita.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/35

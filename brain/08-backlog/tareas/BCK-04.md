---
id: BCK-04
titulo: "Tests categorizados con Trait y reporte de cobertura"
epica: BCK
tipo: chore
estado: pendiente
depende_de: [BCK-01]
orden: 49
archivos: ["backend/CinemAPI.Tests/", "brain/04-arquitectura/testing-backend.md", ".claude/skills/testing-dotnet/SKILL.md"]
actualizado: 2026-12-01
---

# BCK-04 — Tests categorizados con Trait y reporte de cobertura

Épica: [[BCK]]

## Descripción

La cátedra categoriza los tests con `[Trait("Category", "Unit" | "Integration" | "E2E")]` y mide la cobertura con `coverlet` + `reportgenerator` (§10). Hoy no hay ningún `Trait`. Además, con las categorías se pueden correr solo los unitarios donde no hay LocalDB (por ejemplo, en la nube).

## Criterios de aceptación

- [ ] Cada clase de test con su `Trait`: `Application/` y `Architecture/` → `Unit`; `Infrastructure/` (LocalDB) → `Integration`; `WebApi/` con `WebApplicationFactory` → `E2E`.
- [ ] `dotnet test CinemAPI.slnx --filter Category=Unit` corre solo los unitarios, documentado en [[testing-backend]] y en la skill `testing-dotnet`.
- [ ] Cobertura documentada: `dotnet test --collect:"XPlat Code Coverage"` y `reportgenerator` (como herramienta local, ver [[BCK-02]]).
- [ ] Los nombres de test siguen `Metodo_Escenario_ResultadoEsperado` y al objeto bajo prueba se lo llama `_sut` (hoy ya es así; se corrige lo que no).
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La cátedra instala `reportgenerator` como herramienta global; con [[BCK-02]] va al manifiesto local.
- PR:

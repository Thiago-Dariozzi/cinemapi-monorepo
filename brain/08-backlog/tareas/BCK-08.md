---
id: BCK-08
titulo: "IBaseRepository con Get, Update y Delete genéricos"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 53
archivos: ["backend/Domain/Interfaces/IBaseRepository.cs", "backend/Infrastructure/Repositories/BaseRepository.cs"]
actualizado: 2026-12-01
---

# BCK-08 — IBaseRepository con Get, Update y Delete genéricos

Épica: [[BCK]]

## Descripción

La cátedra define `IBaseRepository<T>` con `GetAll`, `Get<TId>`, `Add`, `Update` y `Delete` (§7). El del proyecto tiene `GetAllAsync`, `GetByIdAsync(Guid)`, `ExistsAsync` y `Add`: los Ids son `Guid`, borrar es una baja lógica ([[0007-baja-logica-con-isactive]]) y editar se hace sobre la entidad trackeada ([[0005-backend-services-repositories-controllers]]).

## Criterios de aceptación

- [ ] P-13 respondida. Si se adopta algo: ADR nuevo.
- [ ] `Delete` respeta la baja lógica (`IsActive = false`), no borra filas.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Domain/Interfaces/IBaseRepository.cs`
- `backend/Infrastructure/Repositories/BaseRepository.cs`

## Reglas

- [[catedra-backend]] §7
- [[0005-backend-services-repositories-controllers]]
- [[0007-baja-logica-con-isactive]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-13 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:

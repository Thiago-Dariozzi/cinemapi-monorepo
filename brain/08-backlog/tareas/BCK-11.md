---
id: BCK-11
titulo: "DTOs en Application/Models con Requests y Responses"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 56
archivos: ["backend/Application/"]
actualizado: 2026-12-01
---

# BCK-11 — DTOs en Application/Models con Requests y Responses

Épica: [[BCK]]

## Descripción

La cátedra ubica los DTOs en `Application/Models`, con `Models/Requests` y `Models/Responses` (§6). El proyecto los tiene en `Application/DTOs/<Plural>/` (`Create<X>Request`, `<X>Response`), según la convención de [[backend]].

## Criterios de aceptación

- [ ] P-16 respondida. Si se adopta: `backend.md` y las skills del back actualizadas.
- [ ] Mover los DTOs y sus namespaces sin cambiar el JSON (no es cambio de contrato).
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Application/`

## Reglas

- [[catedra-backend]] §6
- [[backend]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-16 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:

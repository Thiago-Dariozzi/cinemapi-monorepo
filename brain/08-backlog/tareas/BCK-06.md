---
id: BCK-06
titulo: "Servicios de aplicación sin interfaz"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 51
archivos: ["backend/Application/", "backend/WebApi/Controllers/", "backend/CinemAPI.Tests/Architecture/"]
actualizado: 2026-12-01
---

# BCK-06 — Servicios de aplicación sin interfaz

Épica: [[BCK]]

## Descripción

La cátedra registra los servicios de aplicación como clases concretas (`AddScoped<BookService>()`, §6) y deja las interfaces para los servicios que usan infraestructura (§3). El proyecto tiene una interfaz `I<X>Service` por servicio, y un test de arquitectura exige que los controllers dependan de interfaces.

## Criterios de aceptación

- [ ] P-11 respondida. Si se adopta: ADR nuevo y `backend.md` actualizado.
- [ ] Controllers con el servicio concreto; interfaces solo donde la implementación vive en Infrastructure.
- [ ] `Controllers_DependOnServiceInterfaces_NotConcreteServices` actualizado a la regla nueva.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Application/`
- `backend/WebApi/Controllers/`
- `backend/CinemAPI.Tests/Architecture/`

## Reglas

- [[catedra-backend]] §3, §6
- [[0005-backend-services-repositories-controllers]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-11 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:

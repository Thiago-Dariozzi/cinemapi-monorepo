---
id: BCK-10
titulo: "Tests con FluentAssertions, Moq y EF InMemory"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 55
archivos: ["backend/CinemAPI.Tests/"]
actualizado: 2026-12-01
---

# BCK-10 — Tests con FluentAssertions, Moq y EF InMemory

Épica: [[BCK]]

## Descripción

La cátedra usa FluentAssertions, Moq y el proveedor InMemory de EF Core para integración y E2E (§10). El proyecto usa fakes propios (sin librerías de mocking) y SQL Server LocalDB real ([[testing-backend]]). Microsoft desaconseja fuertemente el proveedor InMemory como reemplazo de la base ([[dotnet-oficial]]).

## Criterios de aceptación

- [ ] P-15 respondida: qué paquetes se suman (están en la cátedra §2).
- [ ] Si se suma FluentAssertions: los asserts nuevos lo usan; los existentes se migran en la misma tarea o se deja anotado.
- [ ] No se reemplaza LocalDB por InMemory sin un ADR que lo decida.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/CinemAPI.Tests/`

## Reglas

- [[catedra-backend]] §2, §10
- [[testing-backend]]
- [[dotnet-oficial]] (tests con base de datos)

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-15 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:

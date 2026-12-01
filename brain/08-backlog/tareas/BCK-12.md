---
id: BCK-12
titulo: "API externa con IHttpClientFactory y Polly"
epica: BCK
tipo: feature
estado: bloqueada
depende_de: [BCK-01]
orden: 57
archivos: ["backend/Infrastructure/ExternalServices/", "backend/WebApi/Program.cs"]
actualizado: 2026-12-01
---

# BCK-12 — API externa con IHttpClientFactory y Polly

Épica: [[BCK]]

## Descripción

La cátedra enseña a consumir APIs externas con `IHttpClientFactory` (clientes con nombre) y resiliencia con Polly (retry con backoff exponencial y circuit breaker, §9). CinemAPI no consume ninguna API externa.

## Criterios de aceptación

- [ ] P-17 respondida: si el trabajo tiene que consumir una API externa, cuál y para qué.
- [ ] Interfaz en Domain, implementación en `Infrastructure/ExternalServices`, políticas en `PollyResiliencePolicies` con su configuración por proveedor (§9).
- [ ] Tokens del proveedor en user-secrets, nunca en el código.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Infrastructure/ExternalServices/`
- `backend/WebApi/Program.cs`

## Reglas

- [[catedra-backend]] §2, §9

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-17 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:

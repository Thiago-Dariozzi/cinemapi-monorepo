---
tipo: adr
id: "0028"
estado: aceptada
area: infra
fecha: 2026-12-01
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0028 — Deploy en Azure, como la cátedra

## Contexto

La cátedra despliega el back en Azure App Service con Azure SQL Database y el front en Azure Static Web App, con GitHub Actions ([[catedra-backend]] §11). El proyecto no tenía deploy (P-07). Thiago decidió (2026-12-01) publicarlo en Azure como dice la cátedra.

## Decisión

- Back: Azure App Service (Web App) + Azure SQL Database, con un workflow de build y deploy por ambiente. Secretos en GitHub `secrets` por environment y en Key Vault; datos no sensibles en `vars`.
- Front: Azure Static Web App.
- El deploy sale de `main` (versión estable, [[0004-ramas-main-y-dev]]).

## Alternativas descartadas

- Otro proveedor: la cátedra enseña Azure y es lo que se evalúa.

## Consecuencias

Tareas [[BCK-13]] (back) y [[CIE-05]] (front). Falta definir con qué suscripción de Azure se hace (P-18).

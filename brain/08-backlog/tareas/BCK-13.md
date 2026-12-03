---
id: BCK-13
titulo: "Deploy en Azure con GitHub Actions"
epica: BCK
tipo: feature
estado: bloqueada
depende_de: [BCK-01]
orden: 58
archivos: [".github/workflows/", "backend/WebApi/appsettings.json"]
actualizado: 2026-12-01
---

# BCK-13 — Deploy en Azure con GitHub Actions

Épica: [[BCK]]

## Descripción

La cátedra despliega el back en Azure App Service con Azure SQL, Key Vault y Managed Identity, con un workflow de GitHub Actions de build y deploy por ambiente (§11). El proyecto no tiene deploy (P-07).

## Criterios de aceptación

- [x] P-07 respondida: Azure, como la cátedra ([[0028-deploy-en-azure]]).
- [ ] P-18 respondida: suscripción de Azure y quién la administra.
- [ ] Workflow con job de build y job de deploy por `environment`, secretos de Azure en `secrets` y datos no sensibles en `vars` (§11).
- [ ] La cadena de conexión se sobrescribe por variable de entorno (`ConnectionStrings__...`), y CORS queda restringido a la URL del front publicado.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `.github/workflows/`
- `backend/WebApi/appsettings.json`

## Reglas

- [[0028-deploy-en-azure]]
- [[catedra-backend]] §11, §14
- [[0004-ramas-main-y-dev]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-18 (suscripción de Azure). El front va en [[CIE-05]].
- PR:

---
id: BCK-13
titulo: "Deploy en Azure con GitHub Actions"
epica: BCK
tipo: feature
estado: hecha
depende_de: [BCK-01]
orden: 58
archivos: [".github/workflows/deploy-backend.yml", "brain/04-arquitectura/deploy.md"]
actualizado: 2026-12-04
---

# BCK-13 — Deploy en Azure con GitHub Actions

Épica: [[BCK]]

## Descripción

La cátedra despliega el back en Azure App Service con Azure SQL, Key Vault y Managed Identity, con un workflow de GitHub Actions de build y deploy por ambiente (§11). El proyecto no tiene deploy (P-07).

## Criterios de aceptación

- [x] P-07 respondida: Azure, como la cátedra ([[0028-deploy-en-azure]]).
- [x] P-18 respondida: Azure for Students de Thiago, que la administra solo él (2026-12-04).
- [x] Workflow con job de build y job de deploy por `environment`, secretos de Azure en `secrets` y datos no sensibles en `vars` (§11).
- [x] La cadena de conexión se sobrescribe por variable de entorno (`ConnectionStrings__...`), y CORS queda restringido a la URL del front publicado (`Cors__AllowedOrigins__0` en el App Service; la URL sale de [[CIE-05]]).
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `.github/workflows/deploy-backend.yml` (nuevo)
- `brain/04-arquitectura/deploy.md` (nuevo: cómo funciona y guía paso a paso para el portal de Azure y GitHub)
- `brain/06-preguntas-abiertas/preguntas-abiertas.md`, `brain/01-producto/vision-y-alcance.md`, `brain/04-arquitectura/backend.md`, `brain/README.md`, `brain/08-backlog/epicas/FIN.md`
- `README.md`, `backend/README.md`

## Reglas

- [[0028-deploy-en-azure]]
- [[catedra-backend]] §11, §14
- [[0004-ramas-main-y-dev]]

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-13.md` y `CIE-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/03-decisiones/0028-deploy-en-azure.md`
- `brain/03-decisiones/0004-ramas-main-y-dev.md`
- `brain/05-catedra/catedra-backend.md` (§11 y §14)
- `brain/05-catedra/dotnet-oficial.md`
- `brain/04-arquitectura/backend.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md`
- `.github/workflows/backend.yml`, `backend/WebApi/Program.cs`, `backend/WebApi/appsettings.json`, `backend/Infrastructure/DependencyInjection.cs`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet build CinemAPI.slnx` sin errores y `dotnet format CinemAPI.slnx --verify-no-changes` limpio. El código del back no cambia; `dotnet test` lo corre el CI.
- `dotnet publish WebApi/WebApi.csproj --configuration Release`, el mismo comando del job "build", genera la carpeta para publicar.
- El YAML del workflow se validó con un parser.
- La API publicada con `ASPNETCORE_ENVIRONMENT=Production` y **solo variables de entorno**, contra una base nueva en SQL Server:
  - `dotnet ef database update --configuration Release --connection "..."`, el comando del job "deploy", crea la base sin ningún otro secreto;
  - al arrancar crea el SuperAdmin, y el login responde 200;
  - `/api/health` responde "Healthy";
  - CORS acepta el origen configurado y rechaza `localhost:5173`;
  - `/openapi/v1.json` da 404 (OpenAPI solo en Development).
  La base de prueba se borró al terminar. Que no haya datos de prueba en producción sale del código: `Program.cs` corre el `DbSeeder` solo en Development.
- **No verificado:** la corrida real en Azure. Thiago creó los recursos y cargó los secretos el 2026-12-04 (detalle en [[deploy]]), pero el workflow corre recién cuando llegue a `main`. Desde esta sesión no se pudo consultar la URL de la API ni el environment de GitHub: el proxy los bloquea.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `brain/04-arquitectura/deploy.md`, "Qué está creado" | Compararlo con el portal de Azure | Mismos nombres, regiones y referencias al Key Vault |
| 2 | GitHub → *Settings* → *Environments* → `production` | Mirar los secrets y las variables | Los nombres coinciden con los `secrets.*` y `vars.*` del workflow |
| 3 | Después del release a `main`: *Actions* → *Deploy backend* | Correrlo | Los dos jobs en verde y `/api/health` de la API responde `Healthy` |

Mirar en el código:

- `.github/workflows/deploy-backend.yml`: el firewall que se abre y se cierra con `if: always()`, y los reintentos de las migraciones.

## Notas

- P-18 se resolvió el 2026-12-04: Thiago confirmó Azure for Students y que la administra él solo. Ese mismo día creó los recursos y el environment de GitHub, con la extensión de Claude en el navegador; lo que quedó (regiones distintas por falta de cuota, Key Vault, credencial federada con el formato nuevo de *subject*) está en [[deploy]].
- Un solo environment, `production`, en lugar de `dev` / `prod` como el ejemplo de la cátedra: la suscripción de estudiante alcanza para un ambiente y el deploy sale solo de `main` ([[0004-ramas-main-y-dev]]).
- El back no cambió: toda su configuración ya se podía sobrescribir por variable de entorno. Las migraciones no se aplican al arrancar: las aplica el workflow, como la cátedra.
- Esta rama salió de la de [[CIE-04]] (#54) para no chocar en [[FIN]] y en `README.md`; trae también los commits que pasan CIE-02, CIE-03 y CIE-04 a `hecha`. El front va en [[CIE-05]].
- **2026-12-05, primer deploy (release #58):** el job falló en "Migraciones" con `NETSDK1004` (falta `obj/project.assets.json`). En local no se veía porque `obj/` ya existía. Se sumó `dotnet restore` después de `dotnet tool restore`, como en la cátedra (§11), y se probó en un checkout limpio contra SQL Server.
- PR: [#55](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/55)

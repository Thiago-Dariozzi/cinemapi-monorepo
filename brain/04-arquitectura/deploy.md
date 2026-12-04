---
tipo: arquitectura
descripcion: Cómo se publica CinemAPI en Azure (back en App Service + Azure SQL, front en Static Web App) y la guía paso a paso para crear los recursos y cargar los secretos.
actualizado: 2026-12-04
---

# Deploy en Azure

Decisión: [[0028-deploy-en-azure]]. Suscripción: **Azure for Students de Thiago, que la administra solo él** (P-18, confirmado el 2026-12-04). El back es [[BCK-13]] y el front, [[CIE-05]].

## Cómo funciona

| Parte | Dónde corre | Cómo llega | Qué lo dispara |
|---|---|---|---|
| API (`backend/`) | Azure App Service (Linux, .NET 10) | `.github/workflows/deploy-backend.yml` | Push a `main` que toca `backend/`, o "Run workflow" a mano |
| Base de datos | Azure SQL Database (oferta gratuita, se pausa sola) | Las migraciones las aplica el mismo workflow, antes de publicar | — |
| Web (`frontend/`) | Azure Static Web App | [[CIE-05]] | — |

El workflow del back tiene dos jobs, como enseña la cátedra ([[catedra-backend]] §11):

1. **build:** `dotnet publish` de `WebApi` y sube el resultado como artifact.
2. **deploy** (environment `production` de GitHub):
   1. Entra a Azure con la identidad administrada (OIDC, sin contraseñas guardadas).
   2. Abre el firewall de Azure SQL solo para la IP del runner.
   3. Corre `dotnet ef database update`, con hasta 3 intentos, porque la base gratuita tarda en despertarse.
   4. Cierra el firewall, aunque las migraciones hayan fallado.
   5. Publica en el App Service.
   6. Espera a que `GET /api/health` responda `Healthy`.

La API no cambia para Azure: lee todo de la configuración, y en Azure cada valor sale de una variable de entorno del App Service. Se verificó el 2026-12-04 publicando con `ASPNETCORE_ENVIRONMENT=Production` y solo variables de entorno:

- crea el SuperAdmin y el login anda;
- `/api/health` responde "Healthy";
- CORS acepta solo el origen configurado;
- OpenAPI no se publica fuera de Development;
- `dotnet ef database update --connection` no necesita ningún secreto de la API.

**En producción no hay datos de prueba:** `DbSeeder` (Bogus y usuarios demo) solo corre en Development. Se entra con el SuperAdmin y se cargan películas (por ejemplo, desde TMDB), salas y funciones desde el panel.

## Guía paso a paso (una sola vez)

Los nombres entre `<>` los elegís vos; anotalos, porque después van en GitHub. En el portal de Azure (portal.azure.com) con la cuenta de Azure for Students.

### 1. Grupo de recursos

*Resource groups* → *Create*: `<grupo>` (por ejemplo, `cinemapi-rg`). Usá una región que la suscripción permita: Azure for Students no deja crear recursos en todas, y si una falla al crear, probá otra. Todo lo que sigue va en este grupo y en la misma región.

### 2. Azure SQL

*Azure SQL* → *SQL databases* → *Create*:

- *Apply offer*: la oferta gratuita de Azure SQL Database, si aparece.
- Base: `cinemapi`. Servidor nuevo: `<servidor-sql>`, con autenticación SQL (usuario y contraseña de administrador; guardalos en un lugar seguro, nunca en el repo).
- *Networking*: *Public endpoint* y **"Allow Azure services and resources to access this server" en Sí**, para que el App Service llegue a la base.

Cuando termine, en la base → *Connection strings* → *ADO.NET*: esa cadena, con la contraseña puesta, es `<cadena-sql>`.

### 3. App Service

*App Services* → *Create* → *Web App*:

- Nombre `<webapp>`, *Publish*: *Code*, *Runtime stack*: **.NET 10**, sistema operativo **Linux**.
- Plan: **Free F1** alcanza para la defensa (se duerme sin uso y la primera llamada tarda). Si hace falta, B1 consume crédito de los USD 100 de Azure for Students.

En la Web App → *Settings* → *Environment variables*:

| Pestaña | Nombre | Valor |
|---|---|---|
| *Connection strings* | `CinemaConnection` (tipo *SQLAzure*) | `<cadena-sql>` |
| *App settings* | `Jwt__Key` | Una clave nueva de al menos 32 caracteres, distinta de la de tu user-secrets |
| *App settings* | `SeedSuperAdmin__Email`, `SeedSuperAdmin__Name`, `SeedSuperAdmin__Password` | El SuperAdmin de producción (contraseña según [[0020-contrasena-segura-en-back-y-front]]) |
| *App settings* | `Tmdb__Token` | El token de lectura de TMDB ([[0031-api-externa-tmdb-con-polly]]) |
| *App settings* | `Cors__AllowedOrigins__0` | La URL de la Static Web App, sin `/` al final (se completa en [[CIE-05]]) |

`ASPNETCORE_ENVIRONMENT` no hace falta: sin esa variable, App Service corre en `Production`.

**Key Vault (como la cátedra):** en lugar de pegar los secretos en *App settings*, se pueden guardar en un Key Vault y referenciarlos:

1. En la Web App → *Identity*: activá *System assigned*.
2. Creá el Key Vault `<keyvault>` (con *Azure role-based access control*).
3. En el Key Vault → *Access control (IAM)*: dale a la Web App el rol **Key Vault Secrets User**.
4. Cargá cada secreto en *Secrets* (por ejemplo, `Jwt--Key`).
5. En *App settings*, poné como valor `@Microsoft.KeyVault(SecretUri=https://<keyvault>.vault.azure.net/secrets/Jwt--Key/)`.

La API no cambia: sigue leyendo `Jwt:Key`.

### 4. Identidad para GitHub Actions

1. *Managed Identities* → *Create*: `<identidad>` (por ejemplo, `cinemapi-github`).
2. En la identidad → *Federated credentials* → *Add credential* → *GitHub Actions deploying Azure resources*:
   - organización `Thiago-Dariozzi`;
   - repositorio `cinemapi-monorepo`;
   - *Entity*: **Environment**;
   - *Environment*: **`production`**.
3. En el grupo de recursos → *Access control (IAM)* → *Add role assignment*: rol **Contributor** para `<identidad>`. Así el workflow puede abrir y cerrar el firewall de la base y publicar en la Web App.

Del *Overview* de la identidad anotá el *Client ID*. Anotá también el *Tenant ID* (en *Microsoft Entra ID*) y el *Subscription ID* (en *Subscriptions*).

### 5. GitHub

En el repo → *Settings* → *Environments* → *New environment*: `production`. En *Deployment branches*, solo `main`.

| Tipo | Nombre | Valor |
|---|---|---|
| Secret | `AZURE_CLIENT_ID` | *Client ID* de `<identidad>` |
| Secret | `AZURE_TENANT_ID` | *Tenant ID* |
| Secret | `AZURE_SUBSCRIPTION_ID` | *Subscription ID* |
| Secret | `AZURE_SQL_CONNECTION_STRING` | `<cadena-sql>` |
| Variable | `AZURE_WEBAPP_NAME` | `<webapp>` |
| Variable | `AZURE_SQL_RESOURCE_GROUP` | `<grupo>` |
| Variable | `AZURE_SQL_SERVER_NAME` | `<servidor-sql>`, solo el nombre, sin `.database.windows.net` |

### 6. Primer deploy

El workflow corre desde `main` ([[0004-ramas-main-y-dev]]):

1. Abrí el PR `release: ...` de `dev` a `main` y mergealo.
2. El push a `main` dispara "Deploy backend". También se puede correr a mano desde *Actions* → *Deploy backend* → *Run workflow*, una vez que el archivo está en `main`.

Para comprobar que quedó publicado:

- `https://<url-de-la-webapp>/api/health` responde `Healthy`. La URL está en el *Overview* de la Web App y al final del job "migraciones y deploy".
- El login con el SuperAdmin de producción anda.

## Si algo falla

| Síntoma | Causa probable |
|---|---|
| Falla `azure/login` | La credencial federada no coincide: tiene que ser *Environment* `production` del repo `Thiago-Dariozzi/cinemapi-monorepo` |
| Falla "Abrir el firewall" | Falta el rol *Contributor* de la identidad sobre el grupo, o las variables `AZURE_SQL_*` no coinciden con el servidor |
| Las migraciones fallan los 3 intentos | La cadena no tiene la contraseña o el usuario es otro; o la base sigue pausada (volvé a correr el workflow) |
| `/api/health` no responde | Mirá *Log stream* de la Web App: casi siempre falta `Jwt__Key`, la cadena de conexión o `SeedSuperAdmin__*` |
| El front no puede llamar a la API | `Cors__AllowedOrigins__0` no es exactamente la URL del front (con `https://` y sin `/` final) |

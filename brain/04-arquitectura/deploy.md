---
tipo: arquitectura
descripcion: Cómo se publica CinemAPI en Azure (back en App Service + Azure SQL, front en Static Web App), qué recursos y secretos hay creados y cómo se rehacen.
actualizado: 2026-12-09
---

# Deploy en Azure

Decisión: [[0028-deploy-en-azure]]. Suscripción: **Azure for Students de Thiago, que la administra solo él** (P-18, confirmado el 2026-12-04). El back es [[BCK-13]] y el front, [[CIE-05]].

## Cómo funciona

| Parte | Dónde corre | Cómo llega | Qué lo dispara |
|---|---|---|---|
| API (`backend/`) | Azure App Service (Linux, .NET 10) | `.github/workflows/deploy-backend.yml` | Push a `main` que toca `backend/`, o "Run workflow" a mano |
| Base de datos | Azure SQL Database (oferta gratuita, se pausa sola) | Las migraciones las aplica el mismo workflow, antes de publicar | — |
| Web (`frontend/`) | Azure Static Web App | `.github/workflows/deploy-frontend.yml` | Push a `main` que toca `frontend/`, o "Run workflow" a mano |

El workflow del back tiene dos jobs, como enseña la cátedra ([[catedra-backend]] §11):

1. **build:** `dotnet publish` de `WebApi` y sube el resultado como artifact.
2. **deploy** (environment `production` de GitHub):
   1. Entra a Azure con la identidad administrada (OIDC, sin contraseñas guardadas).
   2. Abre el firewall de Azure SQL solo para la IP del runner.
   3. Corre `dotnet ef database update`, con hasta 3 intentos, porque la base gratuita tarda en despertarse.
   4. Cierra el firewall, aunque las migraciones hayan fallado.
   5. Publica en el App Service.
   6. Espera a que `GET /api/health` responda `Healthy`.

El workflow del front tiene un solo job, **build y deploy**, en el mismo environment: la URL de la API es una variable del environment y el build la necesita. El job:

1. Corre `npm ci` y `npm run build` con `VITE_API_URL`, que es la URL de la API + `/api`.
2. Sube `frontend/dist` con `Azure/static-web-apps-deploy@v1` y el *deployment token* de la Static Web App. El action no vuelve a compilar.
3. `frontend/public/staticwebapp.config.json` queda en la raíz de `dist/`. Su `navigationFallback` responde con `index.html` cualquier ruta que no sea un archivo, así react-router maneja `/cartelera/<id>`, `/admin/...` y las demás al recargar.

La API no cambia para Azure: lee todo de la configuración, y en Azure cada valor sale de una variable de entorno del App Service, que apunta a un secreto del Key Vault. Se verificó el 2026-12-04 publicando con `ASPNETCORE_ENVIRONMENT=Production` y solo variables de entorno:

- crea el SuperAdmin y el login anda;
- `/api/health` responde "Healthy";
- CORS acepta solo el origen configurado;
- OpenAPI no se publica fuera de Development;
- `dotnet ef database update --connection` no necesita ningún secreto de la API.

**En producción no hay datos de prueba:** `DbSeeder` (Bogus y usuarios demo) solo corre en Development. Se entra con el SuperAdmin y se cargan películas (por ejemplo, desde TMDB), salas y funciones desde el panel.

## Qué está creado

Lo creó Thiago el 2026-12-04, en el grupo de recursos `cinemapi-rg`. Las URLs son públicas; los secretos no están acá.

| Recurso | Nombre | Región | Plan / detalle |
|---|---|---|---|
| Grupo de recursos | `cinemapi-rg` | Brazil South | Solo guarda los metadatos |
| Servidor Azure SQL | `cinemapi-sql` | Central US | Autenticación SQL; "Allow Azure services" en Sí |
| Base de datos | `cinemapi` | Central US | Oferta gratuita; al agotar el límite se pausa hasta el mes siguiente |
| App Service Plan | `cinemapi-plan` | Brazil South | Free F1 (Linux) |
| Web App (API) | `cinemapi-api` | Brazil South | .NET 10; identidad *System assigned* activada |
| Key Vault | `cinemapi-kv` | Brazil South | Standard, con permisos RBAC |
| Identidad para GitHub | `cinemapi-github` | Brazil South | Credencial federada `github-production` y rol *Contributor* sobre `cinemapi-rg` |
| Static Web App (front) | `cinemapi-web` | East US 2 (solo metadatos) | Free; *Deployment source: Other* |

Las URLs:

- API: `https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net`. El sufijo es el "nombre de host único" que el portal activa por defecto; el recurso se llama `cinemapi-api`.
- Front: `https://agreeable-meadow-03653fb0f.3.azurestaticapps.net`.

Por qué no está todo en una región:

- Azure SQL no tenía capacidad para la suscripción en Brazil South, East US 2, East US ni West US 2, y quedó en Central US.
- En Central US la cuota de App Service era 0, tanto para F1 como para B1, y por eso la API quedó en Brazil South.
- Cada consulta cruza de Brazil South a Central US: alcanza para la demo, pero suma algo de latencia.

### Secretos del Key Vault

| Secreto en `cinemapi-kv` | Configuración que lo usa en `cinemapi-api` |
|---|---|
| `SqlConnection` | *Connection strings* → `CinemaConnection` (tipo *SQLAzure*) |
| `JwtKey` | `Jwt__Key` |
| `SeedSuperAdminEmail`, `SeedSuperAdminName`, `SeedSuperAdminPassword` | `SeedSuperAdmin__Email`, `SeedSuperAdmin__Name`, `SeedSuperAdmin__Password` |
| `TmdbToken` | `Tmdb__Token` |

Cada valor en la Web App es una referencia, por ejemplo `@Microsoft.KeyVault(VaultName=cinemapi-kv;SecretName=JwtKey)`. La Web App los lee con su identidad, que tiene el rol *Key Vault Secrets User* sobre el Key Vault. Thiago tiene *Key Vault Secrets Officer* para cargarlos.

Además, hay dos valores directos:

- `Cors__AllowedOrigins__0`: la URL del front, sin `/` final.
- `TZ` = `America/Argentina/Buenos_Aires`, con mayúsculas y minúsculas exactas porque Linux distingue. Las reglas "la función ya empezó", "cancelar hasta 2 h antes" y "no crear funciones en el pasado" comparan contra la hora local del servidor (`CinemaClock`). Sin `TZ`, el App Service corre en UTC, 3 horas adelantado. Lo agregó Thiago el 2026-12-09.

`ASPNETCORE_ENVIRONMENT` no está, así que corre en `Production`.

Costos:

- El Key Vault Standard cobra unos USD 0,03 cada 10.000 operaciones y sale del crédito de Azure for Students.
- Lo demás está en planes gratuitos.

### GitHub: environment `production`

Despliega solo desde `main` (*Deployment branches*: `main`).

| Tipo | Nombre | Qué es |
|---|---|---|
| Secret | `AZURE_CLIENT_ID` | *Client ID* de `cinemapi-github` |
| Secret | `AZURE_TENANT_ID` | *Tenant ID* |
| Secret | `AZURE_SUBSCRIPTION_ID` | *Subscription ID* |
| Secret | `AZURE_SQL_CONNECTION_STRING` | La cadena ADO.NET de `cinemapi`, la misma que `SqlConnection` del Key Vault |
| Secret | `AZURE_STATIC_WEB_APPS_API_TOKEN` | El *deployment token* de `cinemapi-web` (workflow del front) |
| Variable | `AZURE_WEBAPP_NAME` | `cinemapi-api` |
| Variable | `AZURE_SQL_RESOURCE_GROUP` | `cinemapi-rg` |
| Variable | `AZURE_SQL_SERVER_NAME` | `cinemapi-sql` |
| Variable | `VITE_API_URL` | La URL de la API + `/api` (workflow del front) |

La credencial federada de `cinemapi-github` usa el formato nuevo de *subject*, con los IDs del usuario y del repo, en lugar de `repo:Thiago-Dariozzi/cinemapi-monorepo:environment:production`. Según la configuración que hizo Thiago, GitHub les manda ese formato a los repos creados después del 15 de julio de 2026. Si `azure/login` falla, lo primero es comparar el *subject* del error con el de la credencial.

## Primer deploy

El workflow corre desde `main` ([[0004-ramas-main-y-dev]]):

1. Abrí el PR `release: ...` de `dev` a `main` y mergealo.
2. El push a `main` dispara "Deploy backend" y "Deploy frontend" (cada uno si cambió su carpeta). La primera vez conviene correrlos a mano desde *Actions* → *Run workflow*, primero el back y después el front. Eso se puede una vez que los archivos están en `main`.

Para comprobar que quedó publicado:

- `https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net/api/health` responde `Healthy`.
- `https://agreeable-meadow-03653fb0f.3.azurestaticapps.net` muestra la cartelera (vacía hasta cargar películas y funciones).
- El login con el SuperAdmin de producción anda, y recargar en `/admin/peliculas` no da 404.

**Cómo salió el primero (2026-12-05):**
- En el release #58, "Deploy frontend" terminó bien y "Deploy backend" falló en "Migraciones" con `NETSDK1004`, porque faltaba `dotnet restore`. Se arregló en #59.
- En el release #60, "Deploy backend" aplicó todas las migraciones, publicó y respondió `Healthy`.
- Thiago entró a la web publicada con el SuperAdmin y anduvo.

## Costos y cómo apagarla

Lo que usa crédito de Azure for Students es casi nada:

| Recurso | Plan | ¿Gasta crédito? |
|---|---|---|
| `cinemapi-api` | Free F1 | No, esté prendida o apagada |
| `cinemapi` (Azure SQL) | Oferta gratuita | No: se pausa sola sin uso. Si llega al límite gratis del mes, se pausa hasta el mes siguiente en lugar de cobrar |
| `cinemapi-web` | Free | No |
| `cinemapi-kv` | Standard | Centavos: unos USD 0,03 cada 10.000 lecturas (la API lee los secretos al arrancar) |
| `cinemapi-github` | — | No |

**El riesgo es el límite gratis de la base, no el crédito.** Si se agota en el mes, la base queda pausada hasta el mes siguiente. Cuánto queda se ve en `cinemapi` → *Overview*, y el crédito, en *Cost Management + Billing*.

Para no usar la base entre pruebas, se puede apagar la API:

- **Apagar:** `cinemapi-api` → *Stop*.
- **Prender:** `cinemapi-api` → *Start*. Tarda uno o dos minutos, y la primera llamada es lenta porque la base se despierta.

El front no se toca: mientras la API esté apagada, muestra errores al cargar datos. Antes de la defensa, prenderla con un día de margen y probar todo una vez.

## Cambiar un secreto

- **Contraseña de SQL:** se cambia en el servidor (`cinemapi-sql` → *Reset password*). Después se actualiza en dos lugares: el secreto `SqlConnection` del Key Vault y el secret `AZURE_SQL_CONNECTION_STRING` de GitHub. Por último se reinicia la Web App.
- **Cualquier otro secreto:** nueva versión en el Key Vault y reiniciar la Web App.

## Rehacerlo desde cero

Si hay que crear todo de nuevo, se siguen las tablas de arriba en este orden:

1. Grupo de recursos.
2. Azure SQL con la oferta gratuita.
3. Web App Linux .NET 10 F1, **sin** activar GitHub Actions en el asistente: crea un workflow propio en el repo.
4. Identidad *System assigned* de la Web App.
5. Key Vault con RBAC y sus roles, y los secretos.
6. Static Web App con *Deployment source: Other*.
7. Variables de entorno de la Web App, incluida `TZ`.
8. Identidad `cinemapi-github` con su credencial federada (*Entity: Environment*, `production`) y el rol *Contributor* sobre el grupo.
9. Environment `production` en GitHub, con sus secrets y variables.

## Si algo falla

| Síntoma | Causa probable |
|---|---|
| Falla `azure/login` | La credencial federada no coincide con el *subject* que manda GitHub (ver arriba) |
| Falla "Abrir el firewall" | Falta el rol *Contributor* de la identidad sobre el grupo, o las variables `AZURE_SQL_*` no coinciden con el servidor |
| Las migraciones fallan los 3 intentos | La cadena no tiene la contraseña o el usuario es otro; o la base sigue pausada (volvé a correr el workflow) |
| `/api/health` no responde | Mirá *Log stream* de la Web App y que las referencias al Key Vault tengan el tilde verde: casi siempre falta `Jwt__Key`, la cadena de conexión o `SeedSuperAdmin__*` |
| El front no puede llamar a la API | `Cors__AllowedOrigins__0` no es exactamente la URL del front (con `https://` y sin `/` final) |
| No deja comprar ni crear funciones de las próximas 3 horas ("ya empezó" o "en el pasado") | Falta `TZ=America/Argentina/Buenos_Aires` en la Web App, o está mal escrita (mayúsculas incluidas) |
| El front dice "Falta VITE_API_URL" | La variable `VITE_API_URL` no está en el environment `production` o está vacía |
| Recargar una ruta da 404 | `staticwebapp.config.json` no llegó a la raíz de `dist/` (tiene que estar en `frontend/public/`) |

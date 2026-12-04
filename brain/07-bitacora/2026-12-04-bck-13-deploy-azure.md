---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — BCK-13: deploy del back en Azure

## Qué se hizo

- Thiago confirmó P-18: se publica con su Azure for Students, que administra solo él. Él crea los recursos en el portal.
- [[BCK-13]]: workflow `.github/workflows/deploy-backend.yml`, armado como el de la cátedra (§11):
  - un job de build y otro de deploy en el environment `production`;
  - login a Azure con identidad administrada (OIDC);
  - firewall de Azure SQL abierto solo para el runner y cerrado siempre;
  - migraciones con reintentos, porque la base gratuita se pausa;
  - deploy al App Service y health check.
- Guía paso a paso en [[deploy]]: grupo de recursos, Azure SQL, App Service con sus variables (o Key Vault), identidad para GitHub, environment `production` con sus secrets y vars, y primer deploy.
- Se probó la API en `Production` con solo variables de entorno: migración, SuperAdmin, health, CORS y OpenAPI apagado. El back no necesitó cambios.

## Decisiones

- Ninguna nueva: se aplica [[0028-deploy-en-azure]]. Se usa un solo environment (`production`) en lugar de `dev` / `prod`; queda anotado en la tarea.

## Notas afectadas

- [[BCK-13]], [[deploy]] (nueva), [[preguntas-abiertas]] (P-18 resuelta), [[vision-y-alcance]], [[backend]], [[README]], [[FIN]]; `README.md` y `backend/README.md`.

## Pendientes

- ~~Thiago: crear los recursos y cargar los secrets y vars en GitHub~~: hecho el mismo día. La API y el Key Vault quedaron en Brazil South y la base en Central US, por falta de cuota ([[deploy]]).
- La contraseña de SQL quedó a la vista en una captura de la extensión del navegador: conviene cambiarla (pasos en [[deploy]], "Cambiar un secreto").
- El primer deploy real se hace con el release `dev` → `main` ([[FIN-06]]).
- [[CIE-05]]: Static Web App para el front y la URL en `Cors__AllowedOrigins__0`.

---
id: CIE-05
titulo: "Deploy del front en Azure Static Web App"
epica: CIE
tipo: feature
estado: en revision
depende_de: [BCK-13]
orden: 61
archivos: [".github/workflows/deploy-frontend.yml", "frontend/public/staticwebapp.config.json"]
actualizado: 2026-12-04
---

# CIE-05 — Deploy del front en Azure Static Web App

Épica: [[CIE]]

## Descripción

Según [[0028-deploy-en-azure]], el front se publica en Azure Static Web App, apuntando a la API publicada en [[BCK-13]].

## Criterios de aceptación

- [x] P-18 respondida: Azure for Students de Thiago ([[BCK-13]]).
- [x] Workflow que publica `frontend/` desde `main`, con `VITE_API_URL` de la API publicada. Desde [[CIE-01]] es obligatoria: sin ella la app falla al cargar.
- [x] Las rutas de react-router funcionan al recargar (`navigationFallback` en `staticwebapp.config.json`).
- [x] CORS del back permite la URL publicada: `Cors__AllowedOrigins__0` en `cinemapi-api` con la URL de `cinemapi-web`, cargado por Thiago el 2026-12-04 ([[deploy]]).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `.github/workflows/deploy-frontend.yml` (nuevo)
- `frontend/public/staticwebapp.config.json` (nuevo)
- `brain/04-arquitectura/deploy.md`, `brain/04-arquitectura/frontend.md`, `brain/08-backlog/epicas/FIN.md`
- `README.md`, `frontend/README.md`

## Reglas

- [[0028-deploy-en-azure]]
- [[catedra-backend]] §11

## Depende de

- [[BCK-13]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/CIE-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/03-decisiones/0028-deploy-en-azure.md`
- `brain/05-catedra/catedra-backend.md` (§11)
- `brain/05-catedra/catedra-frontend.md` (§3, variables de entorno)
- `brain/05-catedra/react-oficial.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/deploy.md`
- `.github/workflows/frontend.yml`, `.github/workflows/deploy-backend.yml`, `frontend/src/api/httpClient.js`, `frontend/src/App.jsx`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 270/270. No hay código nuevo en `src/`.
- El YAML del workflow y el JSON de `staticwebapp.config.json` se validaron con un parser.
- `npm run build` con `VITE_API_URL` de la API publicada: la URL queda en el bundle, no aparece `localhost:5288`, y `staticwebapp.config.json` queda en la raíz de `dist/`.
- Con Playwright, el build de producción servido con `vite preview` contra la API local:
  - la cartelera carga 31 películas;
  - el detalle de una película abre, y al recargar `/cartelera/<id>` sigue mostrando la película.
  Los únicos errores de consola son los pósters de sitios externos, que el proxy de esta sesión bloquea.
- **No verificado:**
  - la corrida real en Azure y el `navigationFallback` de la Static Web App (`vite preview` ya hace ese fallback por su cuenta);
  - el CORS de la API publicada.
  Se prueban con el primer deploy, después del release a `main`.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Después del release a `main`: *Actions* → *Deploy frontend* | Correrlo (después de "Deploy backend") | El job en verde |
| 2 | `https://agreeable-meadow-03653fb0f.3.azurestaticapps.net` | Entrar con el SuperAdmin de producción e ir a Películas | El login anda (sin error de CORS) y se ve el panel |
| 3 | `/admin/peliculas` en la web publicada | Recargar con F5 | Sigue en Películas, sin 404 |

Mirar en el código:

- `.github/workflows/deploy-frontend.yml`: `VITE_API_URL` del environment en el build, y el deploy de `frontend/dist` sin volver a compilar.
- `frontend/public/staticwebapp.config.json`: el `navigationFallback`.

## Notas

- Un solo job (build y deploy) en lugar de dos como el back: el build necesita `VITE_API_URL`, que es una variable del environment `production`, y separarlo en dos jobs registraría dos deploys del mismo environment.
- La Static Web App la creó Thiago el 2026-12-04 con *Deployment source: Other*, para que Azure no agregue su propio workflow al repo.
- Esta rama salió de la de [[BCK-13]] (#55): las dos tocan `deploy.md`, FIN y `README.md`.
- PR: [#56](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/56)

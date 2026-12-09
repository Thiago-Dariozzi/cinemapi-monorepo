# CinemAPI

Sistema de gestión para un complejo de cines: cartelera pública, compra de entradas con butaca numerada, panel del staff y app móvil. Proyecto de la materia Proyecto de Laboratorio (TUP, Universidad Austral, 2026).

> **Antes de trabajar, leé [`AGENTS.md`](AGENTS.md)** (vale para personas y para la IA) y después [`brain/README.md`](brain/README.md).

| Carpeta | Qué es | Cómo se levanta |
|---|---|---|
| [`backend/`](backend/) | API REST en .NET 10 (Clean Architecture, EF Core, SQL Server LocalDB, JWT) | Ver [`backend/README.md`](backend/README.md): user-secrets, `dotnet tool restore`, `dotnet ef database update -p Infrastructure -s WebApi` y `dotnet run --project WebApi --launch-profile http` (queda en `http://localhost:5288`) |
| [`frontend/`](frontend/) | Web en React 19 + Vite + react-bootstrap | `npm install` y `npm run dev` (queda en `http://localhost:5173`, usa `VITE_API_URL` de `.env.development`) |
| [`mobile/`](mobile/) | App Expo / React Native | Copiar `.env.example` a `.env.local` con la IP de la computadora, levantar el back con `--urls http://0.0.0.0:5288`, y `npm install` y `npx expo start` (con Expo Go en el celular) |
| [`brain/`](brain/) | Vault de Obsidian: producto, reglas, decisiones, cátedra y backlog | Abrir la carpeta `brain/` como vault en Obsidian (o leerla como Markdown) |

## Publicado en Azure

| Qué | URL |
|---|---|
| Web | https://agreeable-meadow-03653fb0f.3.azurestaticapps.net |
| API | https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net/api (estado: [`/api/health`](https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net/api/health)) |

En producción no hay datos de prueba: se entra con el SuperAdmin y se cargan películas, salas y funciones desde el panel. La app móvil puede usar esta API poniendo `EXPO_PUBLIC_API_URL=https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net/api` en `mobile/.env.local`. Expo Go pide iniciar sesión con una cuenta de Expo, la misma en el celular y en la compu (`npx expo login`). Cómo se publica y qué hay creado: [`brain/04-arquitectura/deploy.md`](brain/04-arquitectura/deploy.md).

## Cómo se trabaja

- `main` es la versión estable y `dev` es la rama de trabajo diario. Cada tarea sale de `dev` y vuelve a `dev` por PR, y `dev` pasa a `main` cada tanto. Ver [`brain/como-trabajar.md`](brain/como-trabajar.md).
- Antes de mergear un PR: CI en verde y la "Revisión rápida" del PR (unos 5 minutos). Ver [`brain/como-revisar.md`](brain/como-revisar.md).
- Las tareas están en [`brain/08-backlog/`](brain/08-backlog/backlog.md), con su estado en el frontmatter.
- Las decisiones están en [`brain/03-decisiones/`](brain/03-decisiones/indice-decisiones.md).
- El deploy a Azure (API en App Service y web en Static Web App) corre desde `main` con GitHub Actions. Recursos y secretos: [`brain/04-arquitectura/deploy.md`](brain/04-arquitectura/deploy.md).

## Origen

Este monorepo une `Thiago-Dariozzi/CinemAPI` (back) y `Thiago-Dariozzi/CinemAPIFront` (front + `CinemapiPhone`) con todo su historial. Esos repos quedan como registro de la entrega del 27/10/2026 ([ADR-0001](brain/03-decisiones/0001-monorepo-backend-frontend-mobile.md)).

En VS Code, para depurar el back conviene abrir la carpeta `backend/`: su `.vscode/` usa rutas relativas a esa carpeta.

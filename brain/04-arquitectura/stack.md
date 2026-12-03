---
tipo: arquitectura
descripcion: Tecnologías y versiones de backend, frontend y mobile, y qué no se agrega sin preguntar.
actualizado: 2026-12-03
---

# Stack

| Parte | Tecnología | Versión (al 2026-11-30) | Dónde se ve |
|---|---|---|---|
| Backend | .NET / C# | `net10.0` | `backend/Directory.Build.props` |
| | ASP.NET Core (controllers, OpenAPI nativo) | 10.0.13 | `backend/WebApi/WebApi.csproj` |
| | JwtBearer y `PasswordHasher<User>` (framework de ASP.NET Core) | 10.0.13 | `backend/Infrastructure/Infrastructure.csproj` ([[0030-back-seguridad-en-infrastructure]]) |
| | EF Core + SQL Server LocalDB | 10.0.13 | `backend/Infrastructure/Infrastructure.csproj` |
| | Bogus (datos de prueba, solo en Development) | 35.6.5 | `backend/Infrastructure` |
| | `Microsoft.Extensions.Http.Polly` (`IHttpClientFactory` + reintentos y circuit breaker para TMDB) | 10.0.13 | `backend/Infrastructure` ([[0031-api-externa-tmdb-con-polly]]) |
| | xUnit + `Microsoft.AspNetCore.Mvc.Testing` | 2.9.3 / 10.0.13 | `backend/CinemAPI.Tests` |
| | Cobertura: `coverlet.collector` + `reportgenerator` como herramienta local (cátedra §10, [[BCK-04]]) | 6.0.4 / 5.6.2 | `backend/CinemAPI.Tests` y `backend/.config/dotnet-tools.json` |
| Frontend | React + Vite | 19.2 / 8.1 | `frontend/package.json` |
| | react-bootstrap + Bootstrap | 2.10 / 5.3 | |
| | react-router (se usa la v7; la v8 no se adopta sin un ADR) | 7.18 | |
| | date-fns, react-datepicker | 4.4 / 9.1 | |
| | react-toastify (sus estilos se cargan solos, sin importar CSS) | 11.2 | [[BAS-02]] |
| | jwt-decode (expiración y datos del token) | 4.0 | [[AUT-01]] |
| | react-bootstrap-icons | 1.11 | [[PAG-07]] |
| | Vitest + Testing Library + jsdom | 5.0 | |
| Mobile | Expo + React Native | SDK 57 / 0.86 | `mobile/package.json` |
| | `@react-navigation/native` + `@react-navigation/bottom-tabs` (con `react-native-screens` y `react-native-safe-area-context`), `react-native-paper` y `@expo/vector-icons` (Ionicons), instalados con `npx expo install` en [[MOB-02]] | 7.5 / 7.22, Paper 5.15 | `mobile/package.json` |

## Qué no se agrega sin preguntar

- **Back:** nada de MediatR, CQRS, AutoMapper, FluentValidation ni otras librerías "de arquitectura" ([[0005-backend-services-repositories-controllers]]). Ningún paquete NuGet sin decir por qué.
- **Front:** nada de TypeScript, Redux, TanStack Query, Tailwind ni axios (la cátedra usa `fetch`). Solo se suma lo que está en [[catedra-frontend]] §2 y en los ADR.
- **Mobile:** nada de Expo Router ni TypeScript ([[0021-mobile-react-navigation]]). Los paquetes se instalan con `npx expo install`.

# backend/ — CinemAPI (API .NET 10)

Este proyecto vive dentro del monorepo. Las instrucciones están en `../AGENTS.md` y el contexto, en `../brain/`.

Antes de tocar algo acá, leer:

1. `../brain/04-arquitectura/backend.md`: capas, convenciones y reglas de oro (vinculantes).
2. `../brain/04-arquitectura/contrato-api.md`: un cambio de contrato se pregunta antes y actualiza `../frontend/src/api/` en el mismo PR.
3. `../brain/02-dominio/` y `../brain/03-decisiones/indice-decisiones.md`.
4. `../brain/04-arquitectura/testing-backend.md`.

Definition of Done (desde esta carpeta):

```bash
dotnet build CinemAPI.slnx
dotnet test CinemAPI.slnx
dotnet format CinemAPI.slnx --verify-no-changes
```

Skills: `dotnet-csharp`, `clean-architecture`, `efcore-data`, `testing-dotnet`, `/nueva-entidad`, `/auditar-backend`. Revisor: `revisor-backend`.

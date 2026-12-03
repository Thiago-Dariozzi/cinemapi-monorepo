---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-04: tests con categoría y reporte de cobertura

## Qué se hizo

- [[BCK-04]]: cada clase de test lleva `[Trait("Category", "Unit" | "Integration" | "E2E")]` como la cátedra (§10). Quedan 212 unitarios, 27 de integración y 130 E2E.
- `dotnet test CinemAPI.slnx --filter Category=Unit` corre sin base: se probó con SQL Server apagado.
- `reportgenerator` 5.6.2 como herramienta local del manifiesto de [[BCK-02]]; `CoverageReport/` al `.gitignore`. Cobertura de hoy: 84,3 % de líneas.
- 75 tests renombrados a `Metodo_Escenario_ResultadoEsperado` y uno separado en dos.

## Decisiones

- Ninguna nueva. La categoría sale de lo que usa el test, no de la carpeta (por ejemplo, `TmdbHandlerTests` es `Unit`); queda escrito en [[testing-backend]].

## Notas afectadas

- [[BCK-04]], [[testing-backend]], [[stack]], [[FIN]]; skill `testing-dotnet` y `backend/README.md`.

## Pendientes

- Mergear después de #34 ([[BCK-03]]), porque esta rama sale de la de BCK-03.
- Sigue el front: [[GEN-04]].

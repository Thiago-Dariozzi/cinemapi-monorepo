---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — PAG-06: Reportes según la cátedra

## Qué se hizo

- [[PAG-06]]: Reportes pasa a `components/reports/`, con una carpeta por componente. `SalesReport` y `OccupancyReport` (antes adentro de `ReportsPage`) guardan su rango o su día y piden su reporte.
- Los formularios son `Form` de react-bootstrap dentro de una `Card`, con fechas `required` y los rangos rápidos en `FilterChip`. Las tarjetas de totales son `Card` en un `Row` / `Col`, y las tablas usan clases de Bootstrap.
- Se borró la validación del rango en el front (`validateRange`, `isReasonableDate`): la hace el back y su mensaje se muestra tal cual, sin "Reintentar" ante un 400.
- Se borró de `index.css` toda la sección de formularios hechos a mano (incluido el `.form-select` que pisaba el de Bootstrap), los chips viejos y los estilos de reportes.
- 247 tests en total (10 nuevos).

## Decisiones

- Ninguna nueva. Sacar la validación repetida sigue la devolución de los profesores.

## Notas afectadas

- [[PAG-06]], [[frontend]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-10]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Sigue [[GEN-06]] (tema oscuro global: arregla también la barra de ocupación clara).
- La rama sale de la de [[PAG-05]] (#49), encadenada con #48 y #47.

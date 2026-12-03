---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — GEN-04: grilla con Row/Col y estados de carga, vacío y error

## Qué se hizo

- [[GEN-04]]: `EntityGrid` pasa a `components/ui/entityGrid/` con `Row` / `Col` de react-bootstrap (1, 2 y 3 columnas según el ancho). `LoadState.jsx`, que tenía tres componentes, se separa en `ui/loadingState/` (con `Spinner`), `ui/errorState/` (`Alert` + "Reintentar") y `ui/emptyState/`. Ya no queda `components/common/`.
- Se borró el CSS que reemplazan Bootstrap y sus utilidades (`.entity-grid`, `.movies-grid` y `.state-block*`).
- 6 tests nuevos (109 en total). Se probó con Playwright contra la API, en escritorio y en celular.

## Decisiones

- Ninguna nueva.

## Notas afectadas

- [[GEN-04]], [[testing-frontend]], [[REV-08]] (rutas nuevas para revisar).

## Pendientes

- #34 ([[BCK-03]]) y #35 ([[BCK-04]]) siguen abiertos. Esta rama sale de `dev` y no toca [[FIN]] para no chocar con ellos.
- Sigue [[AUT-02]].

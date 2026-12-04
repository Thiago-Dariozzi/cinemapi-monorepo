---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — PAG-01: Cartelera según la cátedra

## Qué se hizo

- [[PAG-01]]: la cartelera pasa a `components/billboard/` (`billboardPage`, `billboardFilters`, `filterChip`, `posterCard`, `moviePoster`), con `Card`, `Badge`, `Button`, `Row` / `Col` y `Alert` de react-bootstrap.
- El `Chip` que estaba adentro de `BillboardFilters` es `FilterChip`, en su carpeta. Los filtros siguen en la URL (`?genero=&fecha=`).
- `MoviePoster` usa el ícono `Film` en lugar del emoji y no necesita un `key` de quien lo usa.
- `ShowtimeSchedule` se mudó sin cambios para no dejar `Billboard/` al lado de `billboard/`.
- Se borran de `index.css` los estilos de la cartelera que ya no se usan.
- 210 tests en total (10 nuevos). Probado con Playwright contra la API, sin sesión, en escritorio y celular.

## Decisiones

- Ninguna nueva. El área `billboard/` ya estaba en [[frontend]]; se anotó que una carpeta PascalCase vieja se vacía entera al crear la nueva en minúsculas.

## Notas afectadas

- [[PAG-01]], [[PAG-02]], [[frontend]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-10]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Siguen [[PAG-02]], [[PAG-03]], [[PAG-05]] y [[PAG-06]].
- La rama sale de la de [[ENT-06]], que sale de la de [[ENT-05]]: cuando se mergeen #44 y #45, pasan a `hecha`.

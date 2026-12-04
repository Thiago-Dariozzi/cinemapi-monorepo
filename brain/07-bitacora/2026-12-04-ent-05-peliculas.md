---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — ENT-05: Películas según la cátedra

## Qué se hizo

- [[ENT-05]]: Películas pasa de `components/Movies/` a `components/catalog/` con el patrón de [[ENT-01]] (`movieDashboard`, `movieContainer`, `movieCard`, `newMovie`, `movieFields.js`, y el buscador de TMDB en `externalMovieSearch`).
- `MovieCard` usa `EntityCard`, que se extiende con `optionsSources` (select de género al editar) y `children` (el panel de funciones). Precio con `formatMoney`, cartelera en un `Badge`, borrado con `ConfirmModal`.
- `MovieDashboard` carga películas, géneros y salas una vez; el panel de funciones las recibe por props y hace 1 pedido por película en vez de 3.
- Se borran de `index.css` los estilos de la card vieja.
- 186 tests en total. Probado con Playwright contra la API como Admin, dejando los datos como estaban.

## Decisiones

- Ninguna nueva. Se sumó al "Patrón de un ABM" de [[frontend]] cómo extender `EntityCard` (`optionsSources`, `children`) y que el dashboard cargue una vez lo que comparten las cards.

## Notas afectadas

- [[ENT-05]], [[ENT-06]], [[frontend]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-09]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Sigue [[ENT-06]] (el panel de funciones).
- La rama sale de la de [[ENT-04]]; cuando se mergee #43, ENT-04 pasa a `hecha` en esta rama o en la de ENT-06.

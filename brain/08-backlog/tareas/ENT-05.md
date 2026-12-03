---
id: ENT-05
titulo: "Películas según la cátedra (MovieCard sobre EntityCard)"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [ENT-01]
orden: 27
archivos: ["frontend/src/components/Movies/Dashboard.jsx", "frontend/src/components/Movies/MovieContainer.jsx", "frontend/src/components/Movies/MovieCard.jsx", "frontend/src/components/Movies/MovieCard.test.jsx", "frontend/src/components/Movies/NewMovie.jsx", "frontend/src/components/Movies/NewMovieData.js", "frontend/src/components/Movies/movieFields.js"]
actualizado: 2026-12-03
---

# ENT-05 — Películas según la cátedra (MovieCard sobre EntityCard)

Épica: [[ENT]]

## Descripción

`MovieCard` (189 líneas) repite la lógica de `EntityCard`. `Dashboard` se llama así a secas y `NewMovieData.js` no sigue el formato `X.data.js` (§3).

## Criterios de aceptación

- [ ] `MovieDashboard` en lugar de `Dashboard`; `NewMovie.data.js` en lugar de `NewMovieData.js`.
- [ ] `MovieCard` usa `EntityCard` (se extiende el genérico si hace falta, por ejemplo con la imagen).
- [ ] Precios con `formatMoney` (hoy `$${suggestedPrice}`).
- [ ] `MovieDashboard` carga salas y películas **una vez** y se las pasa al panel de funciones (prepara ENT-06).
- [x] Toasts al editar y eliminar (hoy no hay). Ya cumplido (auditoría 2026-12-03): mensajes de `useEntityCrud` en `Dashboard`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Movies/Dashboard.jsx`
- `frontend/src/components/Movies/MovieContainer.jsx`
- `frontend/src/components/Movies/MovieCard.jsx`
- `frontend/src/components/Movies/MovieCard.test.jsx`
- `frontend/src/components/Movies/NewMovie.jsx`
- `frontend/src/components/Movies/NewMovieData.js`
- `frontend/src/components/Movies/movieFields.js`

## Reglas

- [[catedra-frontend]] §3, §4, §6
- [[0011-front-componentes-genericos]]

## Depende de

- [[ENT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:

---
id: REV-09
titulo: "Revisar archivo por archivo: frontend: componentes de las entidades"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 77
archivos: ["frontend/src/components/catalog"]
actualizado: 2026-12-04
---

# REV-09 — Revisar archivo por archivo: frontend: componentes de las entidades

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `frontend/src/components/catalog` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `frontend/src/components/catalog/feeCard/FeeCard.jsx`
- [ ] `frontend/src/components/catalog/feeCard/FeeCard.helpers.js`
- [ ] `frontend/src/components/catalog/feeContainer/FeeContainer.jsx`
- [ ] `frontend/src/components/catalog/feeDashboard/FeeDashboard.jsx`
- [ ] `frontend/src/components/catalog/newFee/NewFee.jsx`
- [ ] `frontend/src/components/catalog/newFee/NewFee.data.js`
- [ ] `frontend/src/components/catalog/feeFields.js`
- [ ] `frontend/src/components/catalog/genreCard/GenreCard.jsx`
- [ ] `frontend/src/components/catalog/genreContainer/GenreContainer.jsx`
- [ ] `frontend/src/components/catalog/genreDashboard/GenreDashboard.jsx`
- [ ] `frontend/src/components/catalog/genreDashboard/GenreDashboard.helpers.js`
- [ ] `frontend/src/components/catalog/newGenre/NewGenre.jsx`
- [ ] `frontend/src/components/catalog/newGenre/NewGenre.data.js`
- [ ] `frontend/src/components/catalog/genreFields.js`
- [ ] `frontend/src/components/catalog/externalMovieSearch/ExternalMovieSearch.jsx`
- [ ] `frontend/src/components/catalog/movieCard/MovieCard.jsx`
- [ ] `frontend/src/components/catalog/movieCard/MovieCard.helpers.js`
- [ ] `frontend/src/components/catalog/movieContainer/MovieContainer.jsx`
- [ ] `frontend/src/components/catalog/movieDashboard/MovieDashboard.jsx`
- [ ] `frontend/src/components/catalog/newMovie/NewMovie.jsx`
- [ ] `frontend/src/components/catalog/newMovie/NewMovie.data.js`
- [ ] `frontend/src/components/catalog/movieFields.js`
- [ ] `frontend/src/components/catalog/newScreen/NewScreen.jsx`
- [ ] `frontend/src/components/catalog/newScreen/NewScreen.data.js`
- [ ] `frontend/src/components/catalog/screenCard/ScreenCard.jsx`
- [ ] `frontend/src/components/catalog/screenCard/ScreenCard.helpers.js`
- [ ] `frontend/src/components/catalog/screenContainer/ScreenContainer.jsx`
- [ ] `frontend/src/components/catalog/screenDashboard/ScreenDashboard.jsx`
- [ ] `frontend/src/components/catalog/screenFields.js`
- [ ] `frontend/src/components/catalog/movieShowtimes/MovieShowtimes.jsx`
- [ ] `frontend/src/components/catalog/showtimeForm/ShowtimeForm.jsx`
- [ ] `frontend/src/components/catalog/showtimeForm/ShowtimeForm.helpers.js`
- [ ] `frontend/src/components/catalog/showtimeList/ShowtimeList.jsx`
- [ ] `frontend/src/components/catalog/newUser/NewUser.jsx`
- [ ] `frontend/src/components/catalog/newUser/NewUser.data.js`
- [ ] `frontend/src/components/catalog/userCard/UserCard.jsx`
- [ ] `frontend/src/components/catalog/userContainer/UserContainer.jsx`
- [ ] `frontend/src/components/catalog/userDashboard/UserDashboard.jsx`
- [ ] `frontend/src/components/catalog/userDashboard/UserDashboard.data.js`
- [ ] `frontend/src/components/catalog/userSearch/UserSearch.jsx`
- [ ] `frontend/src/components/catalog/userFields.js`

## Archivos

- `frontend/src/components/catalog` (desde [[ENT-01]]; las demás entidades se suman acá al migrar)

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- Hallazgo 8 de la auditoría de [[CIE-04]] (`auditoria-frontend-2026-12-04`): en `ExternalMovieSearch.jsx`, el botón "Usar" de cada resultado lleva `onClick={() => handleSelect(movie.externalId)}` dentro del `map`. Pasarlo a un componente por resultado con su `handleClick`, como `SeatButton`.
- PR:

---
id: ENT-01
titulo: "Géneros según la cátedra (entidad de referencia)"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [GEN-02, GEN-03, GEN-04, GEN-05]
orden: 23
archivos: ["frontend/src/components/catalog/genreDashboard/GenreDashboard.jsx", "frontend/src/components/catalog/genreContainer/GenreContainer.jsx", "frontend/src/components/catalog/genreCard/GenreCard.jsx", "frontend/src/components/catalog/newGenre/NewGenre.jsx", "frontend/src/components/catalog/genreFields.js"]
actualizado: 2026-12-04
---

# ENT-01 — Géneros según la cátedra (entidad de referencia)

Épica: [[ENT]]

## Descripción

Primera entidad migrada: queda como modelo para las demás. Hoy Géneros no avisa nada al crear, editar o eliminar.

## Criterios de aceptación

- [x] Una carpeta camelCase por componente bajo el área elegida (por ejemplo, `components/catalog/genreDashboard/`), anotada en la tarea. Área: `components/catalog/`.
- [x] `genreFields` en `.js` + `.data.js` si hace falta (sin JSX en la configuración, o en `.jsx` si devuelve JSX). Queda `catalog/genreFields.js` sin JSX y `newGenre/NewGenre.data.js`.
- [x] `<section>` en lugar de `<main>` (hoy hay `<main>` anidado). Ya era `<section>`; Playwright confirma que no hay `main main`.
- [x] Toasts al crear, editar y eliminar; `ConfirmModal` al eliminar. Ya cumplido (auditoría 2026-12-03): `useEntityCrud` muestra los toasts y `EntityCard` pide `ConfirmModal` antes de borrar ([[GEN-03]], [[GEN-05]]).
- [x] Sin emoji en el título (ícono de `react-bootstrap-icons`).
- [x] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Genres/GenreDashboard.jsx` → `frontend/src/components/catalog/genreDashboard/GenreDashboard.jsx` (+ `.helpers.js` y tests)
- `components/Genres/GenreContainer.jsx` → `frontend/src/components/catalog/genreContainer/GenreContainer.jsx`
- `components/Genres/GenreCard.jsx` → `frontend/src/components/catalog/genreCard/GenreCard.jsx`
- `components/Genres/NewGenre.jsx` → `frontend/src/components/catalog/newGenre/NewGenre.jsx` (+ `NewGenre.data.js`)
- `components/Genres/genreFields.jsx` → `frontend/src/components/catalog/genreFields.js`
- `frontend/src/App.jsx`: el import

## Reglas

- [[catedra-frontend]] §3, §4, §6
- [[0017-front-un-componente-por-carpeta-camelcase]]

## Depende de

- [[GEN-02]]
- [[GEN-03]]
- [[GEN-04]]
- [[GEN-05]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-01.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §6)
- `brain/03-decisiones/0017-front-un-componente-por-carpeta-camelcase.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- `brain/08-backlog/epicas/ENT.md`
- `brain/01-producto/pantallas-por-rol.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 134/134 (8 nuevos: `GenreDashboard` con 6 casos contra un `fetch` falso y `countMoviesByGenre` con 2).
- Con Playwright contra la API real, como Admin, en `/admin/generos` (1280 px y 390 px):
  - título "Géneros" con el ícono `Tags` (el del menú) y sin `<main>` anidado; cada card con su cantidad de películas;
  - alta: toast "Género creado correctamente" y aparece la card; edición en la card: toast "Género actualizado correctamente";
  - baja: `ConfirmModal` con "¿Eliminar el género …?" y toast "Género eliminado"; un género con películas no se borra y el error del back sale en un toast;
  - en el celular no hay scroll horizontal. En la consola solo aparece el 409 esperado de la baja rechazada.
- No verificado en el navegador: el estado de error con "Reintentar" (hace falta tirar la API); lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` | Mirar la pantalla | Título con ícono (sin emoji) y cards con "N películas" |
| 2 | `/admin/generos` | Crear un género y después eliminarlo | Toast de alta; al eliminar pide confirmación y avisa con un toast |
| 3 | `/admin/generos` | Eliminar un género que tiene películas | No se borra y el motivo sale en un toast rojo |

Mirar en el código:

- `frontend/src/components/catalog/genreDashboard/GenreDashboard.jsx`: `renderGenres` con carga, error, vacío y lista.
- `frontend/src/components/catalog/genreCard/GenreCard.jsx`: la vista de la card con `Card.Title` y `Card.Text`.
- `brain/04-arquitectura/frontend.md`: "Patrón de un ABM", lo que copian las demás entidades.

## Notas

- Las demás entidades copian lo que se decida acá. Actualizar la estructura objetivo de [[frontend]] si cambia.
- Lo que se decidió está en "Patrón de un ABM" de [[frontend]]: área `catalog/`, campos en `<entidad>Fields.js` sin JSX, la vista de la card dentro de `<Entidad>Card.jsx`, el estado inicial en `New<Entidad>.data.js` y los cálculos en `<Entidad>Dashboard.helpers.js`. También se actualizaron la skill `/nueva-pantalla-crud` y `frontend/README.md`.
- `GenreContainer` se mantiene aunque solo arma el `renderItem` de `EntityGrid`: es la lista de la cátedra (§3, `books/`) y deja al dashboard sin el detalle de la card.
- El conteo de películas sale de `GET /movie` en un pedido aparte (`useEntityList`); hasta que llega, las cards muestran "0 películas" un instante. Si se quiere evitar, el back puede devolver el conteo con el género (tarea aparte).
- Mientras "Reintentar" vuelve a pedir los géneros se muestra la carga (`refreshing` de `useEntityCrud`).
- Esta rama sale de la de [[AUT-05]] (las dos tocan [[testing-frontend]] y [[FIN]]): se mergea después de #39.
- PR: [#40](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/40)

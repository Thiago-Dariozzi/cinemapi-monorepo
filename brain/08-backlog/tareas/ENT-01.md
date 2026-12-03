---
id: ENT-01
titulo: "Géneros según la cátedra (entidad de referencia)"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [GEN-02, GEN-03, GEN-04, GEN-05]
orden: 23
archivos: ["frontend/src/components/Genres/GenreDashboard.jsx", "frontend/src/components/Genres/GenreContainer.jsx", "frontend/src/components/Genres/GenreCard.jsx", "frontend/src/components/Genres/NewGenre.jsx", "frontend/src/components/Genres/genreFields.jsx"]
actualizado: 2026-12-03
---

# ENT-01 — Géneros según la cátedra (entidad de referencia)

Épica: [[ENT]]

## Descripción

Primera entidad migrada: queda como modelo para las demás. Hoy Géneros no avisa nada al crear, editar o eliminar.

## Criterios de aceptación

- [ ] Una carpeta camelCase por componente bajo el área elegida (por ejemplo, `components/catalog/genreDashboard/`), anotada en la tarea.
- [ ] `genreFields` en `.js` + `.data.js` si hace falta (sin JSX en la configuración, o en `.jsx` si devuelve JSX).
- [ ] `<section>` en lugar de `<main>` (hoy hay `<main>` anidado).
- [x] Toasts al crear, editar y eliminar; `ConfirmModal` al eliminar. Ya cumplido (auditoría 2026-12-03): `useEntityCrud` muestra los toasts y `EntityCard` pide `ConfirmModal` antes de borrar ([[GEN-03]], [[GEN-05]]).
- [ ] Sin emoji en el título (ícono de `react-bootstrap-icons`).
- [ ] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Genres/GenreDashboard.jsx`
- `frontend/src/components/Genres/GenreContainer.jsx`
- `frontend/src/components/Genres/GenreCard.jsx`
- `frontend/src/components/Genres/NewGenre.jsx`
- `frontend/src/components/Genres/genreFields.jsx`

## Reglas

- [[catedra-frontend]] §3, §4, §6
- [[0017-front-un-componente-por-carpeta-camelcase]]

## Depende de

- [[GEN-02]]
- [[GEN-03]]
- [[GEN-04]]
- [[GEN-05]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Las demás entidades copian lo que se decida acá. Actualizar la estructura objetivo de [[frontend]] si cambia.
- PR:

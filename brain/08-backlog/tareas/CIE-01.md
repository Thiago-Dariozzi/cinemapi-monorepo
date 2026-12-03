---
id: CIE-01
titulo: "Capa api: sin URL por defecto y mapeos revisados"
epica: CIE
tipo: refactor
estado: pendiente
depende_de: [ENT-06]
orden: 36
archivos: ["frontend/src/api/*.js"]
actualizado: 2026-11-30
---

# CIE-01 — Capa api: sin URL por defecto y mapeos revisados

Épica: [[CIE]]

## Descripción

`httpClient.js` tiene `?? "http://localhost:5288/api"` (la cátedra dice "nunca hardcodees la URL", §3); `updateGenre` devuelve `isActive: true` fijo.

## Criterios de aceptación

- [ ] Sin URL por defecto: si falta `VITE_API_URL`, un error claro al arrancar.
- [ ] Los mapeos coinciden con [[contrato-api]].
- [ ] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/api/*.js`

## Reglas

- [[catedra-frontend]] §3
- [[0010-front-capa-api-separada]]

## Depende de

- [[ENT-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:

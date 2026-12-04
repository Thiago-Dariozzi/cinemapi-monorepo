---
id: REV-07
titulo: "Revisar archivo por archivo: frontend: api, auth, hooks, utils y helpers"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 75
archivos: ["frontend/src/api", "frontend/src/auth", "frontend/src/hooks", "frontend/src/utils", "frontend/src/helpers"]
actualizado: 2026-12-03
---

# REV-07 — Revisar archivo por archivo: frontend: api, auth, hooks, utils y helpers

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `frontend/src/api, frontend/src/auth, frontend/src/hooks, frontend/src/utils, frontend/src/helpers` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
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

- [ ] `frontend/src/api/apiError.js`
- [ ] `frontend/src/api/authApi.js`
- [ ] `frontend/src/api/feeApi.js`
- [ ] `frontend/src/api/genreApi.js`
- [ ] `frontend/src/api/httpClient.js`
- [ ] `frontend/src/api/movieApi.js`
- [ ] `frontend/src/api/purchaseApi.js`
- [ ] `frontend/src/api/reportApi.js`
- [ ] `frontend/src/api/screenApi.js`
- [ ] `frontend/src/api/showtimeApi.js`
- [ ] `frontend/src/api/userApi.js`
- [ ] `frontend/src/components/auth/login/Login.jsx`
- [ ] `frontend/src/components/auth/login/Login.test.jsx`
- [ ] `frontend/src/components/auth/protected/Protected.jsx`
- [ ] `frontend/src/components/auth/protected/Protected.test.jsx`
- [ ] `frontend/src/components/auth/register/Register.jsx`
- [ ] `frontend/src/components/auth/register/Register.test.jsx`
- [ ] `frontend/src/components/auth/authContainer/AuthContainer.jsx`
- [ ] `frontend/src/components/auth/authContainer/AuthContainer.test.jsx`
- [ ] `frontend/src/auth/authFields.js`
- [ ] `frontend/src/auth/roles.js`
- [ ] `frontend/src/hooks/useAsyncData.js`
- [ ] `frontend/src/hooks/useEntityCrud.js`
- [ ] `frontend/src/hooks/useEntityList.js`
- [ ] `frontend/src/hooks/useMovieShowtimes.js`
- [ ] `frontend/src/hooks/usePurchaseList.js`
- [ ] `frontend/src/hooks/useScreenOccupancy.js`
- [ ] `frontend/src/hooks/useSeatSelection.js`
- [ ] `frontend/src/utils/dates.js`
- [ ] `frontend/src/utils/formatShowtime.js`
- [ ] `frontend/src/utils/money.js`
- [ ] `frontend/src/utils/seats.js`

## Archivos

- `frontend/src/api`
- `frontend/src/auth`
- `frontend/src/hooks`
- `frontend/src/utils`
- `frontend/src/helpers`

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
- PR:

---
id: ENT-02
titulo: "Salas según la cátedra"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [ENT-01]
orden: 24
archivos: ["frontend/src/components/catalog/screenDashboard/ScreenDashboard.jsx", "frontend/src/components/catalog/screenContainer/ScreenContainer.jsx", "frontend/src/components/catalog/screenCard/ScreenCard.jsx", "frontend/src/components/catalog/newScreen/NewScreen.jsx", "frontend/src/components/catalog/screenFields.js"]
actualizado: 2026-12-04
---

# ENT-02 — Salas según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Salas.

## Criterios de aceptación

- [x] Mismos criterios que ENT-01: una carpeta camelCase por componente en `components/catalog/`, `screenFields.js` sin JSX y `NewScreen.data.js`, `<section>`, sin emoji (ícono `Display`, el del menú) y estilo de la cátedra.
- [x] Toast de éxito también al eliminar (hoy no hay). Ya cumplido (auditoría 2026-12-03): "Sala eliminada" en `ScreenDashboard`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Screens/ScreenDashboard.jsx` → `frontend/src/components/catalog/screenDashboard/ScreenDashboard.jsx` (+ test)
- `components/Screens/ScreenContainer.jsx` → `frontend/src/components/catalog/screenContainer/ScreenContainer.jsx`
- `components/Screens/ScreenCard.jsx` → `frontend/src/components/catalog/screenCard/ScreenCard.jsx` (+ `ScreenCard.helpers.js` y test)
- `components/Screens/NewScreen.jsx` → `frontend/src/components/catalog/newScreen/NewScreen.jsx` (+ `NewScreen.data.js`)
- `components/Screens/screenFields.jsx` → `frontend/src/components/catalog/screenFields.js` (+ test)
- `frontend/src/App.jsx`: el import

## Reglas

- [[ENT-01]]

## Depende de

- [[ENT-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-02.md`
- `brain/08-backlog/tareas/ENT-01.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §5, §6)
- `brain/05-catedra/react-oficial.md`
- `brain/04-arquitectura/contrato-api.md` (salas)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 151/151 (17 nuevos: `ScreenDashboard` con 5 casos contra un `fetch` falso, `screenLayoutLabel` con 2 y los rangos de `screenFields` con 10).
- Con Playwright contra la API real, como Admin, en `/admin/salas` (1280 px y 390 px):
  - título "Salas" con el ícono `Display` y sin `<main>` anidado; cada card con "N filas × M butacas (X lugares)" y sin badge de estado;
  - el alta arranca vacía: sin filas ni butacas muestra los dos errores; con 6 × 9 crea la sala ("54 lugares") con su toast;
  - edición a 7 filas: toast y "63 lugares"; baja con `ConfirmModal` ("¿Eliminar la sala …?") y toast;
  - "Sala 1", con funciones próximas, no se borra y el motivo del back sale en un toast;
  - en el celular no hay scroll horizontal. En la consola solo aparece el 409 esperado.
- No verificado en el navegador: el estado de error con "Reintentar"; lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/salas` | Mirar la pantalla | Título con ícono (sin emoji) y cards con "N filas × M butacas (X lugares)", sin "Activa" |
| 2 | `/admin/salas` | Guardar una sala solo con el nombre; después completar filas y butacas | Primero, los errores de filas y butacas; después, toast y la card nueva |
| 3 | `/admin/salas` | Eliminar una sala con funciones próximas | No se borra y el motivo sale en un toast rojo |

Mirar en el código:

- `frontend/src/components/catalog/screenCard/ScreenCard.jsx`: la vista de la card sin el badge de estado.
- `frontend/src/components/catalog/screenFields.js`: `validateRange`, que ahora rechaza el vacío.
- `frontend/src/components/catalog/newScreen/NewScreen.data.js`: el alta arranca en `""`.

## Notas

- Sigue el patrón de [[ENT-01]] ("Patrón de un ABM" en [[frontend]]).
- Se sacó el badge "✅ Activa / ❌ Inactiva": `GET /api/screen` devuelve solo las activas (filtro global de EF) y una baja la saca de la lista, así que siempre decía "Activa". Con él se fue `payloadExtra={{ isActive }}`, que `mapScreenToBackend` igual descartaba.
- El alta arrancaba con 10 filas y 12 butacas; ahora arranca en `""`, como pide la cátedra (§5). `validateRange` rechaza el vacío (antes `Number("")` era 0 y el mensaje salía igual, pero por casualidad).
- El mensaje de butacas decía "Las butacas por fila debe ser…"; ahora concuerda ("deben").
- La capacidad se calcula en el front (`rows × seatsPerRow`) porque después de editar la lista mezcla lo enviado, que no trae `capacity`.
- Esta rama sale de la de [[ENT-01]] (#40, ya mergeado). En la misma rama, [[AUT-05]] y [[ENT-01]] pasan a `hecha`.
- PR: [#41](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/41)

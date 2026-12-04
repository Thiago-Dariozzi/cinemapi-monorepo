---
id: CIE-04
titulo: "README, tests y auditoría final contra la cátedra"
epica: CIE
tipo: docs
estado: en revision
depende_de: [CIE-01, CIE-02, CIE-03]
orden: 39
archivos: ["frontend/README.md", "brain/04-arquitectura/frontend.md", "frontend/src/components/purchases/myPurchases/MyPurchases.jsx", "frontend/src/components/auth/profile/Profile.jsx", "frontend/src/components/layout/appLayout/AppLayout.jsx", "frontend/src/components/layout/publicLayout/PublicLayout.jsx", "frontend/src/components/layout/sidebar/Sidebar.jsx", "frontend/src/index.css"]
actualizado: 2026-12-04
---

# CIE-04 — README, tests y auditoría final contra la cátedra

Épica: [[CIE]]

## Descripción

Cerrar la migración: el README describe la estructura nueva, la tabla "Hoy → Objetivo" de [[frontend]] queda vacía y se audita con `/auditar-frontend` contra [[catedra-frontend]].

## Criterios de aceptación

- [x] README del front actualizado: estructura sin `pages/` ni `Layout/`, y los tests nuevos.
- [x] Tabla "Hoy → Objetivo" sin filas pendientes. Para vaciarla se mudaron `pages/MyPurchases`, `pages/Profile` y `components/Layout/` a sus carpetas camelCase, se pasaron a utilidades de Bootstrap y se arreglaron las comillas simples que quedaban.
- [x] Auditoría sin hallazgos altos: los 4 altos se corrigieron acá. Los 2 bajos que quedan se anotaron en [[REV-08]] y [[REV-09]], que ya revisan esos archivos, en lugar de crear tareas nuevas. Reporte: `brain/00-inbox/auditoria-frontend-2026-12-04.md`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/MyPurchases.jsx` (movido) → `frontend/src/components/purchases/myPurchases/MyPurchases.jsx` (+ test), con `MyPurchases.data.js` (el aviso de cancelación) y `MyPurchases.helpers.js` (`splitPurchases`, + test): `LoadingState`, `ErrorState` con "Reintentar" y `EmptyState`
- `pages/Profile.jsx` (movido) → `frontend/src/components/auth/profile/Profile.jsx` (+ test), con `Profile.data.js`: ícono `PersonCircle` en lugar del emoji
- `components/Layout/` (movidos) → `frontend/src/components/layout/appLayout/AppLayout.jsx`, `publicLayout/PublicLayout.jsx` (con `handleCollapse`) y `sidebar/Sidebar.jsx` (con `Button`), con utilidades de Bootstrap
- `frontend/src/App.jsx`: los imports nuevos
- `frontend/src/index.css`: se borran `.msg-*`, `.dashboard`, `.section-title`, `.profile-summary`, `.purchase-section__title`, `.app-layout*`, `.public-layout*`, `.public-footer`, el fondo y el borde de `.public-nav` y la cabecera y el pie de `.sidebar` (de 517 a 356 líneas)
- Comillas dobles en `PurchaseTotals.jsx`, `useSeatSelection.js`, `test/setup.js`, `SeatMap.test.jsx` y `PurchaseSummary.test.jsx`
- `frontend/README.md`, `brain/04-arquitectura/frontend.md`, `testing-frontend.md`, `pantallas-por-rol.md`, [[REV-08]], [[REV-09]], [[REV-10]] y [[FIN]]
- `brain/00-inbox/auditoria-frontend-2026-12-04.md` (nuevo)

## Reglas

- [[catedra-frontend]] §13

## Depende de

- [[CIE-01]]
- [[CIE-02]]
- [[CIE-03]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/CIE-04.md`
- `brain/08-backlog/tareas/CIE-03.md` (las clases que dejó para esta tarea)
- `brain/08-backlog/tareas/REV-08.md`, `REV-09.md` y `REV-10.md` (dónde anotar lo que queda)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/01-producto/pantallas-por-rol.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §6 y §13)
- `brain/05-catedra/react-oficial.md`
- `.claude/skills/auditar-frontend/SKILL.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 270/270 (8 nuevos: `MyPurchases` con 3 casos contra un `fetch` falso, `splitPurchases` con 2 y `Profile` con 3).
- La auditoría con `grep` en todo `frontend/src` (detalle en el reporte): sin class components, TypeScript, `key` con índice, efectos sin dependencias, `fetch` fuera de `api/`, `alert`, `window.confirm`, `console`, estilos inline, emojis, `window.location` ni comentarios en español.
- Con Playwright contra la API real, capturas de antes y después (1280 px y 390 px):
  - Mis entradas (cliente): próximas y pasadas como antes, con el título del mismo tamaño que las demás pantallas;
  - Mi perfil: el ícono en lugar del emoji, el email y el rol arriba de los dos formularios;
  - el menú lateral del staff igual que antes, con "Cerrar sesión" como `Button`, y en el celular pasa arriba sin scroll horizontal. La barra pública y el pie, iguales.
  - Sin errores en la consola. La primera captura mostró el menú lateral más angosto: se le sumó `flex-shrink-0` y quedó en 240 px.
- No verificado en el navegador: el error al cargar Mis entradas y el error al cambiar la contraseña; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/panel/mis-entradas` (como cliente) | Mirar la pantalla | Título con ícono, "Próximas" y "Pasadas" con sus tarjetas; "Cancelar compra" sigue funcionando |
| 2 | `/panel/perfil` | Cambiar el nombre y guardar | Ícono en el título (sin emoji); toast "Tus datos se actualizaron." y el nombre nuevo en la barra |
| 3 | `/admin/generos` (como Admin), en la compu y achicando la ventana | Mirar el menú lateral | Igual que antes; en angosto pasa arriba; "Cerrar sesión" cierra la sesión |

Mirar en el código:

- `frontend/src/components/purchases/myPurchases/MyPurchases.jsx`: `renderPurchases` con los estados de carga, error y vacío.
- `brain/00-inbox/auditoria-frontend-2026-12-04.md`: los hallazgos y a qué tarea fue cada uno.

## Notas

- La tarea pedía solo docs, pero la tabla "Hoy → Objetivo" no se podía vaciar sin mudar las dos pantallas y los layouts que seguían en `pages/` y `components/Layout/`. Se hizo acá, sin cambiar rutas, textos ni flujo.
- Las carpetas vacías que quedaban en el disco (`components/Genres`, `Movies`, `Reports`, `Screens`, `Users`) no estaban en git; se borraron igual.
- `frontend.md` ya no dice que el código no cumple con la nota: la migración terminó.
- Esta rama sale de la de [[CIE-03]] (#53), que sale de la de [[CIE-02]] (#52): las tres tocan `index.css` o las mismas notas del vault.
- PR: [#54](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/54)

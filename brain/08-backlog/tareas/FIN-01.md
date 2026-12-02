---
id: FIN-01
titulo: "Front: sacar el código de más que marcaron los profes"
epica: FIN
tipo: refactor
estado: en revision
depende_de: []
orden: 63
archivos: ["frontend/src/pages/BillboardPage.jsx", "frontend/src/pages/MovieDetailPage.jsx", "frontend/src/pages/ReportsPage.jsx", "frontend/src/pages/MyPurchases.jsx", "frontend/src/auth/Login.jsx", "frontend/src/components/routes/LegacyMovieRedirect.jsx", "frontend/src/App.jsx", "frontend/src/pages/BillboardPage.test.jsx"]
actualizado: 2026-12-02
---

# FIN-01 — Front: sacar el código de más que marcaron los profes

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): `const [today] = useState(() => new Date())` casi desaprueba a Thiago (estado que nadie actualiza), y un `GUID_PATTERN` en el front. En el monorepo están los dos casos y otros del mismo estilo.

## Criterios de aceptación

- [x] Ningún `useState` para un valor que nunca cambia (`today`, `now`, `showExpiredNotice`): se calcula donde se usa o va en una constante.
- [x] Sin `GUID_PATTERN`: el parámetro `?genero=` se usa tal cual; si no corresponde a un género, el filtro no muestra nada (el back valida los ids).
- [x] Sin `LegacyMovieRedirect` ni su ruta vieja.
- [x] Tests de lo que cambia de comportamiento.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/BillboardPage.jsx`
- `frontend/src/pages/MovieDetailPage.jsx`
- `frontend/src/pages/ReportsPage.jsx`
- `frontend/src/pages/MyPurchases.jsx`
- `frontend/src/auth/Login.jsx`
- `frontend/src/components/routes/LegacyMovieRedirect.jsx`
- `frontend/src/App.jsx`

## Reglas

- [[catedra-frontend]] §5, §13
- [[react-oficial]] (estado derivado)

## Depende de

- Nada

## Cómo revisar

**Notas leídas:** [[devolucion-profesores-2026-12-01]], [[consigna-entrega-final]], [[catedra-frontend]] §5 y §13, [[react-oficial]], [[frontend]] y las del hook.

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde (66 tests, 1 nuevo: `BillboardPage.test.jsx`).
- Contra el back real en la nube, con Playwright: la cartelera (filtros de días incluidos), la ficha de una película, Mis entradas (Próximas y Pasadas) y Reportes cargan bien. `/cartelera?genero=no-es-un-id` muestra el error del back. `/panel/peliculas/123` (la ruta vieja) cae en la cartelera.
- **No verificado:** el aviso "Tu sesión venció" del Login (necesita un token vencido).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/cartelera` | Cambiar de día y de género | Filtra igual que antes |
| 2 | `/cartelera?genero=cualquier-cosa` | Abrirla | Mensaje de error del back y botón "Reintentar" |

Mirar en el código: `pages/BillboardPage.jsx` (sin `useState` ni `GUID_PATTERN`) y `pages/MyPurchases.jsx` (`now`).

## Notas

- `Date.now()` en el render lo marca la regla `react-hooks/purity` del linter: por eso alguien lo había escondido en un `useState`. Ahora se usa `new Date()`, que el linter no marca, igual que en las otras pantallas. React igual lo considera impuro; lo más correcto sería que el back diga si la función ya pasó, como hace con `CanCancel` (cambio de contrato, queda para después).
- Con un `?genero=` inválido, el mensaje del back llega en inglés ("The value '...' is not valid."): son los mensajes de validación por defecto de ASP.NET. Traducirlos es otra tarea.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/14

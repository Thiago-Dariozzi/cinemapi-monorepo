---
id: FIN-01
titulo: "Front: sacar el código de más que marcaron los profes"
epica: FIN
tipo: refactor
estado: en curso
depende_de: []
orden: 63
archivos: ["frontend/src/pages/BillboardPage.jsx", "frontend/src/pages/MovieDetailPage.jsx", "frontend/src/pages/ReportsPage.jsx", "frontend/src/pages/MyPurchases.jsx", "frontend/src/auth/Login.jsx", "frontend/src/components/routes/LegacyMovieRedirect.jsx", "frontend/src/App.jsx"]
actualizado: 2026-12-02
---

# FIN-01 — Front: sacar el código de más que marcaron los profes

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): `const [today] = useState(() => new Date())` casi desaprueba a Thiago (estado que nadie actualiza), y un `GUID_PATTERN` en el front. En el monorepo están los dos casos y otros del mismo estilo.

## Criterios de aceptación

- [ ] Ningún `useState` para un valor que nunca cambia (`today`, `now`, `showExpiredNotice`): se calcula donde se usa o va en una constante.
- [ ] Sin `GUID_PATTERN`: el parámetro `?genero=` se usa tal cual; si no corresponde a un género, el filtro no muestra nada (el back valida los ids).
- [ ] Sin `LegacyMovieRedirect` ni su ruta vieja.
- [ ] Tests de lo que cambia de comportamiento.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:

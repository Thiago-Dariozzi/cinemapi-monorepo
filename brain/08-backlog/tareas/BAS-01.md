---
id: BAS-01
titulo: "StrictMode, BrowserRouter en main.jsx y react-router"
epica: BAS
tipo: refactor
estado: pendiente
depende_de: [FND-03]
orden: 7
archivos: ["frontend/index.html", "frontend/src/main.jsx", "frontend/src/App.jsx", "frontend/package.json", "frontend/src/**/*.jsx (imports)"]
actualizado: 2026-11-30
---

# BAS-01 — StrictMode, BrowserRouter en main.jsx y react-router

Épica: [[BAS]]

## Descripción

La cátedra pone `BrowserRouter` y los providers en `main.jsx` y las rutas en `App.jsx` (§3, §7), e importa de `react-router` (§2). React recomienda `StrictMode` ([[react-oficial]]).

## Criterios de aceptación

- [ ] `index.html` con `lang="es"` y el título "CinemAPI".
- [ ] `main.jsx`: `<StrictMode>` + `<BrowserRouter>` alrededor de `<App />`.
- [ ] `App.jsx` solo con rutas y sin comentarios en español.
- [ ] `react-router` en lugar de `react-router-dom` en `package.json` y en todos los imports (`npm install react-router`, previa confirmación).
- [ ] Los efectos siguen andando bien con el doble montaje de StrictMode (sin pedidos duplicados visibles).
- [ ] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/index.html`
- `frontend/src/main.jsx`
- `frontend/src/App.jsx`
- `frontend/package.json`
- `frontend/src/**/*.jsx (imports)`

## Reglas

- [[catedra-frontend]] §2, §3, §7
- [[react-oficial]]

## Depende de

- [[FND-03]]

## Cómo revisar

(Se completa al abrir el PR: la misma guía que la sección "Cómo revisar" del PR. Ver [[como-revisar]].)

## Notas

- PR:

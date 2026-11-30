---
id: BAS-01
titulo: "StrictMode, BrowserRouter en main.jsx y react-router"
epica: BAS
tipo: refactor
estado: en revision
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

- [x] `index.html` con `lang="es"` y el título "CinemAPI".
- [x] `main.jsx`: `<StrictMode>` + `<BrowserRouter>` alrededor de `<App />`.
- [x] `App.jsx` solo con rutas y sin comentarios en español.
- [x] `react-router` en lugar de `react-router-dom` en `package.json` y en todos los imports (`npm install react-router`, OK de Thiago el 2026-11-30).
- [x] Los efectos siguen andando bien con el doble montaje de StrictMode (sin pedidos duplicados visibles).
- [x] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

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

**1. Bajar la rama y correr los comandos**

```bash
git fetch origin
git switch bas-01-strictmode-router
cd frontend
npm install
npm run lint && npm run build && npm run test
```

`npm install` hace falta porque cambió `package.json`: entra `react-router` y sale `react-router-dom`.

**2. Antes de probar:** levantar el back (`dotnet run --project WebApi --launch-profile http` desde `backend/`) y el front (`npm run dev` desde `frontend/`).

**3. Prueba a mano**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `http://localhost:5173/` | Abrir | Redirige a `/cartelera`, la pestaña dice "CinemAPI" y se ven las películas |
| 2 | `/cartelera` | Tocar un género en los filtros | La URL suma `?genero=...` y la lista se filtra |
| 3 | `/cartelera` | Tocar una película | Abre la ficha con sus horarios |
| 4 | Navbar | Tocar "Ingresar" e ingresar con `admin@cinemapi.com` | Entra a `/admin/peliculas` con el menú lateral |
| 5 | Menú lateral | Recorrer Géneros, Salas, Ventas y Reportes | Todas las pantallas cargan como antes |
| 6 | Menú lateral | "Cerrar sesión" y abrir `/admin/generos` | Manda a `/login` |
| 7 | `/cualquier-cosa` | Abrir una ruta que no existe | Redirige a la cartelera, igual que antes (`PageNotFound` es BAS-04) |
| 8 | DevTools → Console | Mirar durante los pasos anteriores | Sin errores rojos de React (los de red, solo si el back está apagado) |

**4. Qué mirar en el código**

- `frontend/src/main.jsx`: `<StrictMode>` envuelve `<BrowserRouter>`, y este envuelve `<App />`.
- `frontend/src/App.jsx`: ya no tiene `BrowserRouter` ni comentarios en español; las rutas son las mismas; 4 espacios, comillas dobles y `;`.
- `frontend/package.json`: `react-router` `^7.18.7` y no `react-router-dom`.
- El resto de los archivos solo cambió la línea del import (`react-router-dom` → `react-router`).

**5. Qué no cambió:** las rutas, los textos y las pantallas. Tampoco el back ni el mobile.

**6. Riesgos**

- En la pestaña Network de DevTools cada pantalla hace los pedidos **dos veces** en desarrollo. Es StrictMode, que monta los efectos dos veces para detectar errores; la primera respuesta se descarta. En `npm run build` / producción no pasa.
- Si algo de navegación no anda (un link, un redirect), es por el cambio de paquete: revisar ese import.

## Notas

- Se instaló `react-router@^7.18.7`, no la última (8.x): pasar a v8 es un cambio mayor y necesita su propio ADR.
- Los 14 archivos donde solo cambió la línea del import conservan su estilo (comillas simples, etc.). Se normalizan en la tarea que los migre (AUT/ENT/PAG), para no mezclar en este PR un cambio de estilo de archivos enteros.
- Prueba automatizada (Playwright contra `npm run dev` con la API simulada): redirect de `/`, filtros de cartelera, ficha, link a login, ruta protegida y ruta inexistente; sin errores ni warnings en consola.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/2

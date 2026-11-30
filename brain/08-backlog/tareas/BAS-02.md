---
id: BAS-02
titulo: "Toasts con react-toastify y notifications.js"
epica: BAS
tipo: feature
estado: en revision
depende_de: [BAS-01]
orden: 8
archivos: ["frontend/src/main.jsx", "frontend/src/components/ui/notifications.js"]
actualizado: 2026-11-30
---

# BAS-02 — Toasts con react-toastify y notifications.js

Épica: [[BAS]]

## Descripción

Base para el feedback que pide la cátedra (§6). Esta tarea solo crea la infraestructura; los `<p className="msg-*">` se reemplazan en GEN-05 y en cada pantalla.

## Criterios de aceptación

- [x] `react-toastify` instalado (OK de Thiago el 2026-11-30; versión 11.2) y `<ToastContainer />` en la raíz.
- [x] `components/ui/notifications.js` exporta `successToast(msg)` y `errorToast(msg)` (y `infoToast` si hace falta).
- [x] Un test que verifica que `errorToast` muestra el mensaje.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/main.jsx`
- `frontend/src/components/ui/notifications.js`

## Reglas

- [[catedra-frontend]] §2, §6
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-01]]

## Cómo revisar

**1. Bajar la rama y correr los comandos**

```bash
git fetch origin
git switch bas-02-toasts
cd frontend
npm install
npm run lint && npm run build && npm run test
```

`npm install` hace falta porque entra `react-toastify`. Tienen que pasar 29 tests: 27 de antes + 2 nuevos.

**2. Antes de probar:** solo `npm run dev`. El back **no** hace falta: ninguna pantalla usa los toasts todavía (las va pasando GEN-05).

**3. Prueba a mano**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `http://localhost:5173/cartelera` | Abrir | Todo se ve igual que antes |
| 2 | DevTools (F12) → Console | Pegar `import("/src/components/ui/notifications.js").then((m) => m.successToast("Género creado"))` y Enter | Arriba a la derecha aparece un aviso oscuro con un tilde verde y "Género creado" |
| 3 | Misma consola | Pegar `import("/src/components/ui/notifications.js").then((m) => m.errorToast("No se pudo guardar"))` | Aparece un aviso con un ícono rojo y el texto |
| 4 | El aviso | Esperar sin tocarlo | Se cierra solo a los 4 segundos (la barra de abajo marca el tiempo) |
| 5 | Otro aviso | Pasar el mouse por encima o tocar la ✕ | Con el mouse encima se pausa; con la ✕ se cierra |

**4. Qué mirar en el código**

- `frontend/src/components/ui/notifications.js`: `successToast`, `errorToast` e `infoToast`, cada uno de una línea.
- `frontend/src/main.jsx`: `<ToastContainer position="top-right" autoClose={4000} theme="dark" />` dentro del `BrowserRouter`, al lado de `<App />`.
- `frontend/src/components/ui/notifications.test.jsx`: los 2 tests.
- `frontend/package.json`: `react-toastify` `^11.2.0`.

**5. Qué no cambió:** ninguna pantalla. Los `<p className="msg-...">` siguen como estaban: se reemplazan en GEN-05 y en cada tarea de pantalla.

**6. Riesgos:** ninguno visible. El `ToastContainer` no ocupa lugar mientras no haya avisos.

## Notas

- `theme="dark"` porque la app usa fondo oscuro.
- La v11 inyecta sus estilos sola: no hace falta importar `react-toastify/dist/ReactToastify.css` (verificado en el navegador: el contenedor queda fijo arriba a la derecha y con fondo oscuro).
- Prueba en el navegador (Playwright contra `npm run dev`): se ven los toasts de éxito y de error, y se cierran solos a los 4 s con la página enfocada. Consola sin errores.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/3

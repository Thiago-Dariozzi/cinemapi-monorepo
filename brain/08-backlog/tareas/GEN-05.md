---
id: GEN-05
titulo: "Hooks de datos con toasts (sin fallos silenciosos)"
epica: GEN
tipo: refactor
estado: en revision
depende_de: [BAS-02]
orden: 22
archivos: ["frontend/src/hooks/useEntityCrud.js", "frontend/src/hooks/useEntityList.js", "frontend/src/hooks/useAsyncData.js", "frontend/src/hooks/usePurchaseList.js"]
actualizado: 2026-12-03
---

# GEN-05 — Hooks de datos con toasts (sin fallos silenciosos)

Épica: [[GEN]]

## Descripción

Hoy `useEntityList` solo hace `console.error` (falla en silencio) y `useEntityCrud` tiene estados `success` / `error` y opciones (`silentMutationErrors`) que se reemplazan por toasts (§6).

## Criterios de aceptación

- [x] `useEntityCrud`: toast de éxito al crear, editar, eliminar y reactivar; toast de error si falla. Sin `success` / `silentMutationErrors`.
- [x] `useEntityList` devuelve `{ list, error }` y avisa con un toast de error.
- [x] Ningún `console.error` sin un aviso al usuario.
- [x] Tests de `useEntityCrud` (alta OK / error) con funciones falsas.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/hooks/useEntityCrud.js`
- `frontend/src/hooks/useEntityList.js`
- `frontend/src/hooks/useAsyncData.js`
- `frontend/src/hooks/usePurchaseList.js`
- Además: los 5 dashboards, `EntityForm`, `EntityCard`, `MovieCard`, `PurchaseCard`, `MovieFunctionsPanel`, `NewMovie`, `SalesPage`, `Profile`, `PurchasePage`, `MyPurchases` e `index.css` (ver Notas).

## Reglas

- [[catedra-frontend]] §6
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-02]]

## Cómo revisar

**Notas leídas:** [[GEN-05]], [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[catedra-frontend]] §6, [[0015-front-notificaciones-toastify-y-confirm-modal]], [[como-revisar]], [[frontend]], [[testing-frontend]], [[stack]], [[react-oficial]] y las del hook ([[README]], [[indice-decisiones]], [[preguntas-abiertas]]).

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde: 70 tests (antes eran 66). Hay 4 nuevos de `useEntityCrud`, y 5 existentes que esperaban un `<p>` ahora esperan el toast.
- Contra la API real, con SQL Server de Linux y Playwright, sin errores en la consola:
  - login con una contraseña incorrecta → toast de error "Email o contraseña incorrectos.", sin `<p>` en el formulario;
  - géneros: el alta, la edición y la baja muestran su toast de éxito, y el alta duplicada muestra el error del back en un toast;
  - perfil: "Tus datos se actualizaron." sale en un toast;
  - compra como cliente: "¡Compra confirmada!…" sale en un toast y lleva a Mis entradas, y la cancelación muestra "Compra cancelada…";
  - películas carga sin toasts de error.
- **No verificado:** que un toast de error de carga de `useEntityList` aparezca con el back caído (lo cubre el código, no un test), y la pantalla de funciones de `MovieFunctionsPanel` con un error real.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` | Crear un género y después crear otro con el mismo nombre | Toast verde "Género creado correctamente" y después toast rojo con el error del back |
| 2 | La card del género nuevo | Eliminarlo | Toast verde "Género eliminado" |
| 3 | `/login` | Entrar con una contraseña incorrecta | Toast rojo, sin mensaje debajo del formulario |

Mirar en el código:

- `frontend/src/hooks/useEntityCrud.js`: `mutate` muestra el toast de éxito y deja que el error suba.
- `frontend/src/components/ui/entityForm/EntityForm.jsx` y `entityCard/EntityCard.jsx`: atrapan ese error y lo muestran con `errorToast`.

## Notas

- **Un solo lugar para cada aviso:**
  - el hook avisa los éxitos;
  - el error de una acción lo avisa el componente que lo atrapa (`EntityForm`, `EntityCard`, `MovieCard`, `PurchaseCard`, `PurchasePage`), con `errorToast`, porque además tiene que seguir editando o no limpiar el formulario.
  
  Así el criterio "toast de error si falla" se cumple sin mostrar el mismo error dos veces. El error de carga queda como estado de la pantalla (`useEntityCrud`, `useAsyncData`), salvo en `useEntityList`, que no tiene pantalla propia y avisa con un toast.
- Al pasar a toasts se borraron los estados que guardaban mensajes (`success`, `submitError`, `saveError`, `deleteError`, `actionError`, `cancelError`), sus `<p>` y la clase `.msg-success`. `Profile` y `PurchasePage` usaban el mismo patrón, y la compra ya no pasa `purchasedId` por el `state` de la navegación para que `MyPurchases` muestre el mensaje.
- `useEntityList` ahora recibe el mensaje de error. Los 4 lugares que lo usan pasan uno propio.
- `MovieFunctionsPanel`: se sacaron los `console.error`, la carga de salas y películas avisa con un toast, y se pasaron comentarios en español y comillas. El resto lo rehace [[ENT-06]].
- Quedan dos cosas para otras tareas:
  - `RouteErrorBoundary` todavía tiene un `console.error`, pero muestra una pantalla de error, y lo borra [[PAG-07]];
  - los `window.confirm` de `MovieCard`, `PurchaseCard` y `MovieFunctionsPanel` siguen hasta [[ENT-05]], [[ENT-06]] y [[PAG-04]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/21

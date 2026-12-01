---
id: GEN-01
titulo: "FieldInput y FieldBody con Form de react-bootstrap"
epica: GEN
tipo: refactor
estado: hecha
depende_de: [BAS-01]
orden: 18
archivos: ["frontend/src/components/ui/fieldInput/FieldInput.jsx", "frontend/src/components/ui/fieldInput/FieldInput.helpers.js", "frontend/src/components/common/EntityForm.jsx", "frontend/src/components/common/EntityCard.jsx", "frontend/src/components/Movies/MovieCard.jsx"]
actualizado: 2026-11-30
---

# GEN-01 — FieldInput y FieldBody con Form de react-bootstrap

Épica: [[GEN]]

## Descripción

Los campos genéricos pasan a `Form.Group controlId` + `Form.Label` + `Form.Control` / `Form.Select` / `Form.Check`, con `isInvalid` y `Form.Control.Feedback` (el borde rojo de §8).

## Criterios de aceptación

- [x] Se mueven a `components/ui/fieldInput/` (y `fieldBody/` si sigue existiendo).
- [x] Errores con `isInvalid` + `Form.Control.Feedback`; sin clases `form-input--error`.
- [x] El label sigue asociado (`getByLabelText` funciona en los tests).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/FieldInput.jsx` y `FieldBody.jsx` → `frontend/src/components/ui/fieldInput/FieldInput.jsx` (+ `FieldInput.test.jsx`)
- `frontend/src/components/common/fieldValidation.js` → `frontend/src/components/ui/fieldInput/FieldInput.helpers.js` (+ `FieldInput.helpers.test.js`)
- Imports en `common/EntityForm.jsx`, `common/EntityCard.jsx` y `Movies/MovieCard.jsx`

## Reglas

- [[catedra-frontend]] §4, §5, §8
- [[0016-front-ui-con-react-bootstrap]]

## Depende de

- [[BAS-01]]

## Cómo revisar

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde (45 tests, 9 nuevos). El test de edición de `MovieCard` sigue encontrando los campos con `getByLabelText`.
- En el navegador, con una página temporal (no commiteada) que monta el alta de película (`EntityForm`) y la edición de un cargo (`EntityCard`, con checkbox) con el CSS real de la app, comparando contra `dev`: los campos se ven oscuros como antes, el error aparece con borde rojo, ícono y texto debajo, y el checkbox se tilda. Sin errores en consola.
- **No verificado:** las pantallas reales contra el back, porque la sesión en la nube no tiene .NET.

**Revisión rápida**

Levantar el back (`dotnet run --project WebApi --launch-profile http` en `backend/`) y el front (`npm run dev` en `frontend/`), y entrar como admin.

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/peliculas`, formulario "Agregar Nueva Película" | Entrar en "Título" y salir sin escribir | Borde rojo, ícono y "El título es obligatorio" abajo |
| 2 | El mismo formulario | Elegir un género, destildar "¿Está en cartelera disponible?", completar el resto y guardar | La película se crea fuera de cartelera y el formulario se limpia |
| 3 | `/admin/generos`, una card | "Editar", borrar el nombre y salir del campo | Error en rojo y "Guardar" deshabilitado |
| 4 | La misma card | Escribir un nombre nuevo y "Guardar" | El género queda con el nombre nuevo |

Mirar en el código:

- `frontend/src/components/ui/fieldInput/FieldInput.jsx`: `Form.Group controlId` + `Form.Label` + `Form.Control` / `Form.Select` / `Form.Check`, con `isInvalid` y `Form.Control.Feedback`.
- `frontend/src/components/ui/fieldInput/FieldInput.test.jsx`: label asociado, error solo si el campo se tocó, select y checkbox.

## Notas

- `FieldBody` desaparece: `FieldInput` ya incluye el label y el error, y el checkbox usa `Form.Check`, que trae su propio label. La API de props no cambió (`field`, `value`, `touched`, `error`, `onChange`, `onBlur`, `optionsSources`, `compact`); `compact` pasa a `size="sm"`.
- `fieldValidation.js` pasa a `FieldInput.helpers.js` (en el PR quedó `fieldInput.helpers.js`; se corrigió en [[GEN-02]] según [[catedra-frontend]] §3) ([[0017-front-un-componente-por-carpeta-camelcase]]).
- **Tema oscuro:** la app tiene fondo oscuro propio y los campos de Bootstrap vienen blancos. Se resolvió con `data-bs-theme="dark"` en cada campo (modo de color de Bootstrap 5.3), sin CSS nuevo. Ponerlo en toda la app (`<html data-bs-theme="dark">`) es una decisión global que va con [[0027-front-tema-oscuro-fijo-con-bootstrap]] ([[GEN-06]]).
- Quedan en `index.css` clases que ya no usa ningún campo genérico (`form-select--error`, `form-error-text`, `form-checkbox-row`, `form-checkbox`), y otras que todavía usan pantallas sin migrar (`form-input`, `form-select`, `form-label`, `form-input--error` en `MovieFunctionsPanel`). Las borra [[CIE-03]]. Mientras tanto, el `Form.Select` toma el estilo de `.form-select` de `index.css`, que tiene la flecha dorada.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/8

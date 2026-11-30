---
id: GEN-02
titulo: "EntityForm con Form y Button"
epica: GEN
tipo: refactor
estado: en revision
depende_de: [GEN-01]
orden: 19
archivos: ["frontend/src/components/ui/entityForm/EntityForm.jsx", "frontend/src/components/ui/entityForm/EntityForm.helpers.js", "frontend/src/components/ui/fieldInput/FieldInput.jsx", "frontend/src/auth/Login.test.jsx", "frontend/src/index.css"]
actualizado: 2026-11-30
---

# GEN-02 — EntityForm con Form y Button

Épica: [[GEN]]

## Descripción

Reescribir `EntityForm` con `Card` + `Form onSubmit` + `Button type="submit"`, manteniendo sus props ([[0011-front-componentes-genericos]]).

## Criterios de aceptación

- [x] Se mueve a `components/ui/entityForm/EntityForm.jsx`.
- [x] Grupos de campos con `Row` / `Col`; sin la `key` con índice (hoy `EntityForm.jsx:82`).
- [x] Al enviar con errores, el foco va al primer campo inválido (`useRef`).
- [x] El formulario no se limpia si el envío falla; se limpia si sale bien (`resetOnSuccess`).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityForm.jsx` → `frontend/src/components/ui/entityForm/EntityForm.jsx` (+ `EntityForm.test.jsx`)
- `frontend/src/components/ui/entityForm/EntityForm.helpers.js` (+ `EntityForm.helpers.test.js`): `buildPayload`, `groupFields`, `rowClassName`, `firstInvalidField`
- `frontend/src/components/ui/fieldInput/FieldInput.jsx`: recibe `ref` y lo pasa al control
- `frontend/src/components/ui/fieldInput/fieldInput.helpers.js` → `FieldInput.helpers.js` ([[catedra-frontend]] §3)
- `frontend/src/auth/Login.test.jsx`: el test del email inválido, adaptado al botón habilitado
- `frontend/src/index.css`: `.entity-form { max-width: 600px; }`
- Imports en `Login`, `Register`, `Profile`, `NewFee`, `NewGenre`, `NewMovie`, `NewScreen` y `NewUser`

## Reglas

- [[catedra-frontend]] §4, §5
- [[react-oficial]] (refs)

## Depende de

- [[GEN-01]]

## Cómo revisar

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde (56 tests, 11 nuevos: 7 de `EntityForm` y 4 de sus helpers).
- En el navegador, comparando contra `dev`: `/login` y `/registro` reales (sin back), y el alta de película en una página temporal (no commiteada). El formulario queda en una `Card` oscura con el título dorado; al enviar con errores no se envía, se marcan todos los campos y el foco va al primero inválido ("Género" con el título completo). Sin errores en consola.
- **Contra el back real** (API en la nube con SQL Server 2025 y los datos del seed, con Playwright): los 4 pasos de la revisión rápida dan lo esperado. Los únicos errores de consola son las imágenes de `picsum.photos`, que la red de la nube bloquea.
- **No verificado:** el Perfil (usa el mismo `EntityForm` con `resetOnSuccess={false}`, cubierto por un test).

**Revisión rápida**

Levantar el back (`dotnet run --project WebApi --launch-profile http` en `backend/`) y el front (`npm run dev` en `frontend/`).

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/login` | Escribir un email sin `@` y tocar "Ingresar" | No entra, aparece "El email no tiene un formato válido" y el cursor queda en Email |
| 2 | `/login` | Ingresar como admin | Entra al panel, igual que antes |
| 3 | `/admin/peliculas`, "Agregar Nueva Película" | Completar solo el título y tocar "Guardar Película" | Errores en rojo en los campos que faltan y el cursor en "Género" |
| 4 | El mismo formulario | Completar todo y guardar | La película se crea y el formulario se limpia |

Mirar en el código:

- `frontend/src/components/ui/entityForm/EntityForm.jsx`: `Card` + `Form onSubmit` + `Row`/`Col` + `Button type="submit"`, y el foco con `fieldRefs` en `handleSubmit`.
- `frontend/src/auth/Login.test.jsx`: el test del email inválido ahora toca "Ingresar" y verifica que no se llama a la API y que el foco queda en Email.

## Notas

- **Cambio visible:** el botón de enviar ya no se deshabilita cuando hay errores (solo mientras se envía). Si no, el criterio del foco no se puede cumplir: con el botón deshabilitado no hay envío. Es lo que pide [[catedra-frontend]] §8 (foco en el campo con error). El test del Login se adaptó: sigue verificando que con un email inválido no se llama a la API.
- La `key` de cada fila es la `key` de su primer campo (`groupFields`), sin índice.
- `compact` en un grupo pasa a `<Col xs={4}>` (antes, 120 px fijos).
- El error del envío y "Para guardar falta completar..." usan `text-danger` en lugar de `msg-inline-error`. Los toasts en los formularios son de [[GEN-05]].
- Quedan sin uso en `index.css`: `form-panel__title`, `form-body`, `form-row`, `form-row__grow`, `form-row__fixed`, `form-field`, `form-field--lg`, `form-checkbox-row`, `form-checkbox`, `form-error-text` y `form-select--error`. Las borra [[CIE-03]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/9

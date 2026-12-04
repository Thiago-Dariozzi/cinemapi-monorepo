---
id: ENT-03
titulo: "Cargos según la cátedra"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [ENT-01]
orden: 25
archivos: ["frontend/src/components/catalog/feeDashboard/FeeDashboard.jsx", "frontend/src/components/catalog/feeContainer/FeeContainer.jsx", "frontend/src/components/catalog/feeCard/FeeCard.jsx", "frontend/src/components/catalog/newFee/NewFee.jsx", "frontend/src/components/catalog/feeFields.js"]
actualizado: 2026-12-04
---

# ENT-03 — Cargos según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Cargos. Se mantiene la recarga de la lista después de cada cambio (marcar uno vigente desmarca al anterior).

## Criterios de aceptación

- [x] Mismos criterios que ENT-01: una carpeta camelCase por componente en `components/catalog/`, `feeFields.js` sin JSX y `NewFee.data.js`, `<section>`, sin emoji (ícono `Receipt`, el del menú) y estilo de la cátedra.
- [x] Se mantiene el aviso "No hay ningún cargo vigente", ahora en un `Alert` de react-bootstrap.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Fees/FeeDashboard.jsx` → `frontend/src/components/catalog/feeDashboard/FeeDashboard.jsx` (+ test)
- `components/Fees/FeeContainer.jsx` → `frontend/src/components/catalog/feeContainer/FeeContainer.jsx`
- `components/Fees/FeeCard.jsx` → `frontend/src/components/catalog/feeCard/FeeCard.jsx` (+ `FeeCard.helpers.js` y test)
- `components/Fees/NewFee.jsx` → `frontend/src/components/catalog/newFee/NewFee.jsx` (+ `NewFee.data.js`)
- `components/Fees/feeFields.jsx` → `frontend/src/components/catalog/feeFields.js` (+ test)
- `frontend/src/App.jsx`: el import

## Reglas

- [[ENT-01]]
- [[reglas-de-catalogo]]

## Depende de

- [[ENT-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-03.md`
- `brain/08-backlog/tareas/ENT-01.md` y `ENT-02.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/02-dominio/reglas-de-catalogo.md` (cargos por servicio)
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §5, §6)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 169/169 (18 nuevos: `FeeDashboard` con 6 casos contra un `fetch` falso, `feeDescription` con 2 y los rangos de `feeFields` con 10).
- Con Playwright contra la API real, como SuperAdmin, en `/admin/cargos` (1280 px y 390 px):
  - título "Cargos" con el ícono `Receipt`; la card "Cargo por servicio" con "10 % del subtotal + $ 0,00 por compra" y el `Badge` "Vigente";
  - el alta arranca con el monto fijo vacío; un cargo de 12,5 % + $ 150 se crea "No vigente"; al editarlo y marcarlo vigente, la lista se recarga y "Cargo por servicio" pasa a "No vigente";
  - al eliminar el vigente, `ConfirmModal` con el nombre y el aviso "No hay ningún cargo vigente" en un `Alert`; al volver a marcar "Cargo por servicio", el aviso se va (quedó como estaba);
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado en el navegador: el estado de error con "Reintentar"; lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/cargos` (SuperAdmin) | Mirar la pantalla | Título con ícono (sin emoji) y el cargo vigente con el badge verde "Vigente" |
| 2 | `/admin/cargos` | Crear un cargo con "Vigente" tildado | Toast; el nuevo queda "Vigente" y el anterior "No vigente" |
| 3 | `/admin/cargos` | Eliminar el cargo vigente | Pide confirmación con el nombre y aparece el aviso amarillo de "No hay ningún cargo vigente" |

Mirar en el código:

- `frontend/src/components/catalog/feeDashboard/FeeDashboard.jsx`: `renderFees`, con el `Alert` y la carga solo al reintentar.
- `frontend/src/components/catalog/feeCard/FeeCard.jsx`: el `Badge` de vigente.
- `frontend/src/components/catalog/feeCard/FeeCard.helpers.js`: la descripción con el porcentaje en formato es-AR.

## Notas

- Sigue el patrón de [[ENT-01]] ("Patrón de un ABM" en [[frontend]]) y se mantiene `reloadAfterMutation`: marcar uno vigente desmarca al anterior en el back.
- Con `reloadAfterMutation`, `refreshing` queda en `true` después de cada cambio; si el dashboard mostrara la carga en ese momento, la lista desaparecería un instante. Por eso la carga se muestra solo mientras carga la primera vez o reintenta después de un error.
- El alta arrancaba con el monto fijo en `"0"`; ahora arranca en `""` (§5) y hay que escribir el 0. La validación avisa: "El monto fijo es obligatorio (ingresá un número)".
- El porcentaje se muestra con coma decimal ("12,5 %"); antes salía "12.5 %".
- La card ya no convierte el porcentaje y el monto a texto (`String(...)`): `validateAmount` lo hace al validar.
- Esta rama sale de la de [[ENT-02]] (#41, ya mergeado); en la misma rama, [[ENT-02]] pasa a `hecha`.
- PR: [#42](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/42)

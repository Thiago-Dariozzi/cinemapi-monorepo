---
id: CIE-03
titulo: "index.css: borrar lo que ya no se usa"
epica: CIE
tipo: chore
estado: en revision
depende_de: [ENT-06, PAG-07]
orden: 38
archivos: ["frontend/src/index.css"]
actualizado: 2026-12-04
---

# CIE-03 — index.css: borrar lo que ya no se usa

Épica: [[CIE]]

## Descripción

Después de pasar a react-bootstrap, quedan en `index.css` (1665 líneas) solo las clases que se siguen usando.

Al empezar esta tarea quedaban 610 líneas; ahora son 517.

## Criterios de aceptación

- [x] Cada clase que queda tiene al menos un uso (verificado con `grep`).
- [x] Variables de color unificadas con las de Bootstrap cuando se pueda: no queda ninguna variable propia, todo usa `var(--bs-*)`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/index.css`:
  - se borran `:root` con sus 7 variables, `.app-header`, `.app-title`, `.btn--outline-gold`, `.accent-title`, `.btn-accent` y `.functions-muted` (sin uso), y el `.btn` y `.btn + .btn` que pisaban los botones de Bootstrap;
  - los colores pasan a las variables de Bootstrap; `body` solo conserva el fondo más oscuro que las cards;
  - las reglas repetidas del `react-datepicker` se agrupan, y todo queda con 4 espacios y comentarios en inglés.
- `frontend/README.md`: la regla de estilos ya no menciona variables en `:root`

## Reglas

- [[0016-front-ui-con-react-bootstrap]]

## Depende de

- [[ENT-06]]
- [[PAG-07]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/CIE-03.md`
- `brain/08-backlog/tareas/CIE-04.md` (la auditoría final, que se encarga de Mis entradas, Perfil y los layouts)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/03-decisiones/0016-front-ui-con-react-bootstrap.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§2 y §4: utilidades de Bootstrap en lugar de CSS propio)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 262/262. Ningún test depende de `index.css`.
- Con `grep`, cada clase que queda en `index.css` aparece en algún `.jsx` (las del `react-datepicker`, `.nav-link` y `.active` las pone la librería o react-bootstrap). No queda ningún `var(--` que no sea de Bootstrap.
- Con Playwright contra la API real, capturas de antes y después (1280 px y 390 px) de login, cartelera, ficha, compra (mapa con dos butacas elegidas), Mis entradas, Perfil, Géneros, Salas, Películas con el `DatePicker` abierto, Ventas, Reportes y Clientes. Lo que cambia:
  - los botones son los de Bootstrap: los `size="sm"` de las cards (Editar, Eliminar, Cancelar compra) ahora se ven chicos, y el texto ya no va en negrita;
  - el menú lateral del staff pasa del azul muy oscuro al negro de la barra pública, y el dorado es el `warning` de Bootstrap (#ffc107 en lugar de #ffb703).
  - El resto (mapa de butacas, calendario, tarjetas) se ve igual. Sin errores en la consola.
- No verificado: una butaca ocupada en el mapa (la función de la prueba no tenía); usa `--bs-danger-bg-subtle`, el mismo rojo oscuro que el `Alert` de error.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` (como Admin) | Mirar las cards y el menú | Botones "Editar" / "Eliminar" chicos de Bootstrap; el menú lateral en negro con el ítem activo en dorado |
| 2 | Películas → "Agregar función" | Abrir el calendario de la fecha | Calendario oscuro, con el día de hoy en dorado y los días pasados apagados |
| 3 | Ficha de una película → una función (como cliente) | Elegir dos butacas | El mapa se ve como antes; las elegidas en dorado |

Mirar en el código:

- `frontend/src/index.css`: sin `:root` ni `.btn`, y cada color con `var(--bs-...)`.

## Notas

- Siguen en `index.css` las clases que usan Mis entradas (`.msg-*`, `.dashboard`, `.section-title`, `.purchase-section__title`), Perfil (`.profile-summary`) y los dos layouts (`.sidebar*`, `.public-nav*`, `.app-layout*`): tienen uso, así que esta tarea no las borra. Pasarlas a componentes de react-bootstrap queda para la auditoría de [[CIE-04]] (fila nueva en "Hoy → Objetivo" de [[frontend]]).
- El `.btn` propio pisaba a Bootstrap en todos los botones: padding fijo (así `size="sm"` no achicaba nada), sin borde y en negrita. Con Bootstrap, `size="sm"` vuelve a funcionar.
- El fondo de la página (`#121212`) es el único color propio que queda: con el fondo del tema oscuro de Bootstrap, las cards (que usan el mismo) no se distinguirían del fondo.
- [[frontend]] suma la regla 10 (colores de Bootstrap en `index.css`).
- Esta rama sale de la de [[CIE-02]] (#52, en revisión) porque toca las mismas notas del vault ([[FIN]]).
- PR: [#53](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/53)

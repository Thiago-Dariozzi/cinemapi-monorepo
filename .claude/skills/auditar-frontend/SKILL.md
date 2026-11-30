---
name: auditar-frontend
description: Audita frontend/ contra los apuntes de la cátedra, los ADR y react.dev; genera un reporte con severidades y convierte los hallazgos en tareas del backlog. Invocar con /auditar-frontend [ruta o tema opcional].
disable-model-invocation: true
argument-hint: "[ruta | api | hooks | components | styles | tests]"
---

# /auditar-frontend

Alcance: `$ARGUMENTS` (si está vacío, todo `frontend/src/`). Los comandos se corren desde `frontend/`. El mobile tiene sus propias reglas (`brain/04-arquitectura/mobile.md`).

## 1. Línea de base

1. `git status` limpio; si no, avisar y parar. Trabajar en una rama que sale de `dev` (`cie-auditoria-<fecha>`), nunca en `main`.
2. `npm install` si falta `node_modules`; correr `npm run lint`, `npm run build` y `npm run test` y guardar el resultado.
3. Leer `brain/05-catedra/catedra-frontend.md` (literal, **manda**), `brain/05-catedra/react-oficial.md`, `brain/04-arquitectura/frontend.md`, `brain/03-decisiones/indice-decisiones.md`, `brain/08-backlog/backlog.md` (para no duplicar tareas) y las skills `react-catedra` y `testing-react`.

## 2. Revisión

Recorrer cada archivo del alcance y usar `Grep` en todo el alcance para cada patrón:

- **Cátedra §1, §4, §13:** class components (`extends Component`), `function` en lugar de arrow function, props sin desestructurar, handlers que no son `handleXxx`, lógica pesada en el JSX, comillas simples o 2 espacios, TypeScript.
- **Estructura §3 (ADR-0017):** carpetas que no son camelCase, más de un componente por archivo, componentes fuera de su área.
- **Estado §5:** inputs no controlados sin motivo, estado mutado, keys con índice, estado derivado guardado.
- **Efectos §6:** `useEffect` sin dependencias, efectos para lógica de un evento, fetch sin limpieza.
- **Servidor §6 (ADR-0010):** `fetch` fuera de `src/api`, URL con valor por defecto, campos que no coinciden con `brain/04-arquitectura/contrato-api.md`.
- **Feedback §6 (ADR-0015):** `alert`, `window.confirm`, `console.error` sin aviso, altas, ediciones o bajas sin toast.
- **UI §4 (ADR-0016):** `<input>`, `<button>`, `<select>` o `<form>` a mano donde hay un componente de react-bootstrap; emojis como íconos; `style={{`.
- **Ruteo y auth §7, §8 (ADR-0014):** `session.js` / `useSession`, rutas protegidas sin `Outlet`, ruta `*` sin `PageNotFound`, `window.location`.
- **Comentarios en español** y `console.log` (ADR-0012).
- **Accesibilidad:** inputs sin label asociado, botones solo con ícono sin `aria-label`, imágenes sin `alt`.
- **Tests:** comportamiento sin test en lo que se tocó últimamente.

## 3. Reporte

Escribir el reporte en `brain/00-inbox/auditoria-frontend-<fecha>.md`:

| # | Severidad | Archivo:línea | Regla (fuente) | Problema | Corrección propuesta | ¿Cambia lo visible? | Tarea |
|---|---|---|---|---|---|---|---|

Severidades: **Crítica** (bug, seguridad, viola un "qué evitar" de la cátedra §13), **Alta** (viola la cátedra o un ADR), **Media** (duplicación, UX, mantenibilidad), **Baja** (estilo).

Cada hallazgo se asigna a una tarea existente del backlog, o se crea una tarea nueva con `brain/_plantillas/tarea.md`. Mostrar el resumen y **esperar confirmación** antes de corregir, salvo que el usuario haya pedido corregir directamente.

## 4. Corrección

Se corrige tarea por tarea, siguiendo `brain/como-trabajar.md`: una rama por tarea desde `dev`, la DoD en verde y un commit `refactor(<ID>): <qué>` sin coautoría de LLMs. No se cambian textos, rutas ni el flujo visible sin avisar, y no se agregan dependencias sin preguntar.

## 5. Cierre

Resumen: tareas creadas o actualizadas, qué se corrigió, pendientes con motivo y qué conviene revisar a mano en el navegador.

---
tipo: catedra
descripcion: Reglas de la documentación oficial de React (react.dev) para lo que la cátedra no cubre. Cada regla con su link.
actualizado: 2026-11-30
---

# React oficial (lo que la cátedra no cubre)

Prioridad: [[catedra-frontend]] **gana** sobre esta nota. Acá solo va lo que la cátedra no dice o lo que hace falta para aplicarla bien. Toda regla nueva lleva el link a la página de react.dev de la que sale. Una regla sin fuente no se agrega.

| Tema | Regla | Fuente |
|---|---|---|
| Modo estricto | Envolver la app en `<StrictMode>` en `main.jsx`. En desarrollo monta los efectos dos veces para encontrar efectos sin limpieza | https://react.dev/reference/react/StrictMode |
| Error boundaries | Solo se pueden escribir como **clase**. Como la cátedra prohíbe las clases, el proyecto no usa error boundaries ni `React.lazy` ([[0018-front-sin-lazy-ni-error-boundary-de-clase]]) | https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary |
| Reglas de los hooks | Solo en el nivel superior de un componente o de un custom hook, nunca dentro de `if`, bucles ni callbacks | https://react.dev/reference/rules/rules-of-hooks |
| Componentes dentro de componentes | **No** se define un componente adentro de otro: se declara en el nivel del módulo (en este proyecto, en su propio archivo) | https://react.dev/learn/your-first-component#nesting-and-organizing-components |
| Pureza | Un componente calcula el JSX a partir de props y estado, sin modificar variables de afuera durante el render | https://react.dev/learn/keeping-components-pure |
| Estado derivado | Lo que se puede calcular de props o estado se calcula en el render, no se guarda en otro estado ni se sincroniza con un efecto | https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state |
| Efectos innecesarios | Antes de escribir un `useEffect`, revisar si hace falta (complementa §6 de la cátedra) | https://react.dev/learn/you-might-not-need-an-effect |
| Fetch en efectos | Si un efecto pide datos, necesita limpieza (una variable `ignore`) para descartar respuestas viejas | https://react.dev/learn/synchronizing-with-effects#fetching-data |
| Keys | Estables y únicas entre hermanos (el `id`). Nunca `Math.random()` ni el índice si la lista cambia | https://react.dev/learn/rendering-lists#rules-of-keys |
| Inputs controlados | `value` + `onChange` (`checked` en checkbox). Un input no pasa de controlado a no controlado: el valor inicial nunca es `undefined` | https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable |
| Refs al DOM | `useRef` para enfocar un input (por ejemplo, el primer campo con error) | https://react.dev/learn/manipulating-the-dom-with-refs |
| Ids accesibles | `useId` para generar ids de `label` / `input` cuando un componente se repite | https://react.dev/reference/react/useId |
| Context | `createContext` + provider + `useContext`. El `value` es un objeto; si se recrea en cada render, se puede memorizar con `useMemo` | https://react.dev/reference/react/useContext |
| Provider en React 19 | `<AuthContext value={...}>` y `<AuthContext.Provider value={...}>` funcionan los dos. El proyecto usa `.Provider`, como la cátedra | https://react.dev/reference/react/createContext#provider |
| `useMemo` / `useCallback` | Solo si hay un problema medido o hace falta una referencia estable (dependencia de un efecto o value de un Context). No por reflejo | https://react.dev/reference/react/useMemo#should-you-add-usememo-everywhere |
| Custom hooks | Empiezan con `use` y comparten **lógica**, no estado: cada llamada tiene su propio estado | https://react.dev/learn/reusing-logic-with-custom-hooks |
| Compartir estado | Se sube al ancestro común más cercano y se baja por props; si hay *props drilling*, se usa Context | https://react.dev/learn/sharing-state-between-components |

## React Router (complemento de §7 de la cátedra)

| Tema | Regla | Fuente |
|---|---|---|
| Paquete | En la v7, `react-router-dom` solo re-exporta `react-router`. Se importa de `react-router`, como la cátedra | https://reactrouter.com/upgrading/v6 |
| Rutas protegidas | Layout route sin `path` cuyo `element` devuelve `<Outlet />` o `<Navigate replace />` | https://reactrouter.com/start/declarative/routing |

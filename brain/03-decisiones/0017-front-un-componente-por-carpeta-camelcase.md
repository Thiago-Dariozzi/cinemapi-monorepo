---
tipo: adr
id: "0017"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0017 — Front: un componente por carpeta camelCase

## Contexto

Hoy hay carpetas PascalCase por entidad (`components/Genres/`) con varios componentes, y archivos con más de un componente (`LoadState.jsx` tiene 3). La cátedra pide que cada componente vaya en su carpeta camelCase, con el archivo en PascalCase, organizado por área ([[catedra-frontend]] §3).

## Decisión

Cada componente va en `components/<area>/<nombreCamelCase>/<NombrePascal>.jsx`, con su test, `.helpers.js`, `.data.js` o `.css` al lado si los tiene. Un componente por archivo. La reorganización se hace **entidad por entidad** (una tarea por entidad o pantalla), no toda de una vez.

## Alternativas descartadas

- Moverlo todo en un solo commit: es difícil de revisar y rompe todo junto.

## Consecuencias

Ver la estructura objetivo en [[frontend]].

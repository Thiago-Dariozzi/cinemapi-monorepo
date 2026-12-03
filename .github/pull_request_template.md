<!-- Título del PR: <ID-tarea>: <qué hace>. Ejemplo: "BAS-02: toasts con react-toastify" -->

## Tarea

- Nota: `brain/08-backlog/tareas/<ID>.md`
- Rama: `<id>-<descripcion>` → `dev`

## Qué cambia

<!-- 2 o 3 líneas, en español simple. -->

## Notas leídas

<!-- Las notas de brain/ que se leyeron para hacer la tarea. La skill /tarea <ID> arma la lista (ADR-0024). -->

- 

## Ya verificado (por quien abrió el PR)

<!-- Lo que corrió quien hizo la tarea (o la IA), con el resultado. La persona que revisa no lo repite. -->

- [ ] CI en verde (front: lint, build y tests · back: build, tests y format).
- [ ] Prueba en el navegador o contra la API: qué se probó y el resultado (con captura si sirve).
- [ ] Lo que **no** se pudo verificar y por qué (por ejemplo: "no se probó contra el back real").

## Revisión rápida (para quien revisa, unos 5 minutos)

<!-- Obligatorio (ADR-0023). Máximo 4 pasos de prueba y 3 archivos. Procedimiento: brain/como-revisar.md -->

**Probar** (front con `npm run dev` y/o back con `dotnet run`, según la tarea; si no hace falta levantar nada, decirlo):

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | | | |

**Mirar en el código** (*Files changed*):

- `ruta/archivo`: qué buscar.

## Checklist de quien abre el PR

- [ ] "Notas leídas" completo (la lista de /tarea más lo que se haya leído aparte).
- [ ] Criterios de aceptación tildados y `estado: en revision` en la nota de la tarea.
- [ ] "Ya verificado" y "Revisión rápida" copiados en "Cómo revisar" de la tarea.
- [ ] Si cambió una regla o una decisión: el vault está actualizado (nota de dominio, ADR, `contrato-api`).
- [ ] Sin `Co-Authored-By` de un modelo ni "Generated with" (ADR-0003).

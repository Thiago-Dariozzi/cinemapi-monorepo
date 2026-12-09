---
id: FIN-07
titulo: "Mejoras de la prueba en producción: funciones en el pasado y aviso del formulario de películas"
epica: FIN
tipo: fix
estado: en revision
depende_de: []
orden: 69
archivos: ["backend/Application/Services/ShowtimeService.cs", "frontend/src/components/ui/entityForm/EntityForm.jsx"]
actualizado: 2026-12-09
---

# FIN-07 — Mejoras de la prueba en producción: funciones en el pasado y aviso del formulario de películas

Épica: [[FIN]]

## Descripción

Thiago probó en la web publicada (2026-12-09) cargar una película, una función y comprarla como cliente. Todo anduvo, pero encontró dos cosas para mejorar (pedido explícito):

1. **Se podía crear una función en un horario que ya pasó.** El calendario no dejaba elegir un día anterior a hoy, pero sí una hora de hoy que ya había pasado, y la API la aceptaba.
2. **El formulario de películas confundía.** "Para guardar falta completar o corregir: ..." aparecía en rojo apenas se abría la pantalla, antes de tocar nada. Después de guardar bien, el formulario se limpiaba y el aviso volvía a aparecer, como si hubiera fallado. El toast "Película creada correctamente" sí salía, arriba a la derecha, pero el aviso rojo del formulario llamaba más la atención.

## Criterios de aceptación

- [x] La API rechaza con 400 crear una función que empieza en el pasado o en este momento, y mover una existente a un horario así. A una función que ya empezó se le puede seguir cambiando el precio.
- [x] El front muestra el mensaje de la API en un toast. No se suma una validación propia en el front: quien valida es el back ([[devolucion-profesores-2026-12-01]]).
- [x] El aviso de campos faltantes no aparece al abrir el formulario. Nombra solo los campos que el usuario ya tocó, o todos si intentó guardar. Después de guardar bien, desaparece.
- [x] Tests: 3 del servicio de funciones (horario pasado al crear, horario pasado al editar y cambio de precio de una que ya empezó) y 3 del formulario genérico. Fallan sin el cambio.
- [x] DoD del back y del front en verde.

## Archivos

- `backend/Application/Services/ShowtimeService.cs`
- `backend/CinemAPI.Tests/Application/Services/ShowtimeServiceTests.cs`
- `frontend/src/components/ui/entityForm/EntityForm.jsx`
- `frontend/src/components/ui/entityForm/EntityForm.test.jsx`
- `brain/02-dominio/reglas-de-catalogo.md`, `brain/04-arquitectura/contrato-api.md`

## Reglas

- [[0029-errores-con-resultados-y-problem]]
- [[devolucion-profesores-2026-12-01]]
- [[reglas-de-catalogo]]

## Depende de

- Nada.

## Cómo revisar

### Notas leídas

- `brain/02-dominio/reglas-de-catalogo.md`
- `brain/04-arquitectura/contrato-api.md`
- `brain/05-catedra/devolucion-profesores-2026-12-01.md`
- `brain/03-decisiones/0029-errores-con-resultados-y-problem.md`
- `brain/08-backlog/tareas/ENT-05.md` (por qué el alta de películas usa `showMissingFields`)

### Ya verificado

- Back:
  - `dotnet build`: 0 advertencias;
  - `dotnet test`: 382 de 382 contra SQL Server;
  - `dotnet format --verify-no-changes`: OK.
- Front:
  - `npm run lint`: OK;
  - `npm run build`: OK;
  - `npm run test`: 273 de 273.
- Los 3 tests nuevos del servicio y 3 de los 4 del formulario fallan sin el cambio. El cuarto ("lista todos al intentar guardar") ya pasaba y queda como regresión.
- Probado en el navegador contra la API local, como Admin, en `/admin/peliculas`:
  - al abrir, sin aviso;
  - salir del título vacío: "falta... Título";
  - guardar vacío: los 4 campos;
  - guardar bien: toast "Película creada correctamente" y sin aviso;
  - función hoy a una hora que ya pasó: toast "La función no puede empezar en el pasado: elegí una fecha y hora futuras.";
  - la misma función 3 h más tarde: se crea.
- **No verificado:** en producción. Se publica con la release final ([[FIN-06]]).

### Revisión rápida

**Para probar** (con `dotnet run` y `npm run dev`, como Admin):

1. `/admin/peliculas`: al entrar no hay aviso rojo. Guardar vacío lista los campos. Completar y guardar muestra el toast y el aviso desaparece.
2. "Agregar función" en una película, hoy, a una hora que ya pasó: toast de error con el mensaje de la API.

**Para mirar:**

- `backend/Application/Services/ShowtimeService.cs`: `StartsInThePast` en `CreateAsync` y `UpdateAsync`.
- `frontend/src/components/ui/entityForm/EntityForm.jsx`: `missingLabels` filtra por `touched`.

## Notas

- El toast de éxito ya existía. Lo que confundía era el aviso rojo que volvía a aparecer.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/63

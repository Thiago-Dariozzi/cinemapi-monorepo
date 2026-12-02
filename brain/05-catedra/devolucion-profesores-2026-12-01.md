---
tipo: catedra
descripcion: Devolución de los profesores en la defensa del 2026-12-01 (a Juan, que tiene que volver a presentar, y a Thiago). Lo que marcan como error o mala práctica.
actualizado: 2026-12-02
---

# Devolución de los profesores (2026-12-01)

Contada por Thiago el 2026-12-02. Vale como pedido explícito del equipo ([[README]], prioridad 1): lo que acá se marca como error no se vuelve a hacer.

## Qué marcaron

- **Juan desaprobó** por dos motivos: varios errores y malas prácticas en el código (back y front), y no supo defenderlo. Vuelve a presentar en unos 15 días, con su propio repo y su computadora.
- **A Thiago casi lo desaprueban** por esto, en el front:
  ```js
  const [today] = useState(() => new Date());
  ```
  Un estado que nadie actualiza. Lo que no cambia no es estado.
- **Validar en el front lo que ya valida el back:**
  ```js
  const GUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  ```
- **Crear manejadores de errores "personalizados" que ya vienen** (por ejemplo, el 404): ASP.NET Core ya los trae (`NotFound()`, `Conflict()`, `Problem(...)`).
- **Muchas carpetas `Security`, una por capa:** se podría hacer una sola y manejar todo ahí.
- "Y así un montón de errores de ese estilo".

## El criterio que se deduce

**Código de más:** no reimplementar lo que ya trae React, ASP.NET Core o EF; no guardar en estado lo que no cambia; no validar dos veces; no repartir una responsabilidad en varias carpetas; no dejar código muerto. Se aplica en la épica [[FIN]] y en la revisión archivo por archivo [[REV]].

## Para la entrega

- La aprobación es individual y cada uno presenta con su computadora. Desde el 2026-12-01 el único repo que vale para Thiago es el monorepo; los repos viejos no se vuelven a usar.
- La consigna está en [[consigna-entrega-final]].

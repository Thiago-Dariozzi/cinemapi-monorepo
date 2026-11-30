---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — FND-09: acciones del CI en Node 24

## Qué se hizo

- Thiago vio en la corrida de Backend de `dev` (PR #5) el aviso "Node.js 20 is deprecated". Las anotaciones de la API muestran el mismo aviso en Frontend.
- Se creó [[FND-09]] y se subieron `actions/checkout`, `actions/setup-node` y `actions/setup-dotnet` de `@v4` a `@v5`.

## Decisiones

- Ninguna nueva: es mantenimiento del CI de [[FND-04]].

## Notas afectadas

- [[FND-09]] (nueva), [[FND]], [[backlog]].

## Pendientes

- Confirmar con las anotaciones del CI del PR que el aviso desapareció, y recién ahí cerrar [[FND-09]].

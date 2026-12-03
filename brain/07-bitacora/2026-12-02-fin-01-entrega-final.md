---
tipo: sesion
actualizado: 2026-12-02
---

# 2026-12-02 — Plan de la entrega final y FIN-01

## Qué se hizo

- Thiago contó la devolución de los profesores del 2026-12-01 (Juan desaprobó por errores, malas prácticas y la defensa; a Thiago casi lo desaprueban por un `useState` de más) y pasó la consigna de la entrega final. Quedaron en [[devolucion-profesores-2026-12-01]] y [[consigna-entrega-final]]; el hook carga la devolución en cada sesión.
- Desde ahora el único repo que vale es el monorepo; Juan prepara su recuperatorio con sus repos ([[FND-05]]).
- Épica [[FIN]] con el plan de la entrega y épica [[REV]] (revisión archivo por archivo, después de la entrega).
- [[FIN-01]]: sin `useState` para valores fijos, sin `GUID_PATTERN` y sin la ruta vieja `LegacyMovieRedirect`.

## Decisiones

- Thiago confirmó: errores del back como la cátedra ([[FIN-02]], reemplaza el [[0008-errores-como-problemdetails]] cuando se implemente) y seguridad en una sola carpeta `Infrastructure/Security` ([[FIN-03]]).
- API de terceros recomendada: TMDB (P-17, falta confirmar).

## Notas afectadas

- [[FIN]], [[REV]], [[FIN-01]] a [[FIN-06]], REV-01 a REV-12, [[FND-05]], [[FND-11]], [[preguntas-abiertas]] (P-19), [[backlog]], [[README]].

## Pendientes

- P-17 (TMDB), P-18 (suscripción de Azure), P-19 (fecha de la defensa).
- Los mensajes de validación por defecto del back llegan en inglés.

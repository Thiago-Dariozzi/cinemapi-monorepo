---
tipo: sesion
actualizado: 2026-12-09
---

# 2026-12-09 — FIN-07: mejoras de la prueba en producción

## Qué se hizo

- Thiago probó en Azure el recorrido completo (película, función y compra como cliente) y anduvo. Pidió dos mejoras ([[FIN-07]]):
  - **Funciones en el pasado:** la API ahora responde 400 si se crea una función, o se mueve una existente, a un horario que ya pasó. Una función que ya empezó puede seguir cambiando de precio. El front muestra el mensaje de la API en un toast, sin validación propia.
  - **Formulario de películas:** el aviso "Para guardar falta completar..." ya no aparece al abrir ni después de guardar bien. Nombra solo los campos tocados, o todos al intentar guardar.
- Regla nueva en [[reglas-de-catalogo]] y en [[contrato-api]].

## Decisiones

- Ninguna nueva. Se siguió el criterio de no validar dos veces ([[devolucion-profesores-2026-12-01]]).

## Notas afectadas

- [[FIN-07]], [[FIN]], [[reglas-de-catalogo]], [[contrato-api]].

## Pendientes

- Publicarlo con la release final ([[FIN-06]]).

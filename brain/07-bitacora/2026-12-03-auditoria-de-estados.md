---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — Auditoría de estados del backlog

## Qué se hizo

- Se revisaron contra el código las 28 tareas pendientes:
  - front: GEN-04, GEN-06, AUT-02, AUT-03, AUT-05, ENT-01 a ENT-06, PAG-01 a PAG-06, CIE-02 a CIE-04;
  - back: BCK-02, BCK-03, BCK-04, BCK-07, BCK-14;
  - además FND-06, FIN-05 y FIN-06.
- **Ninguna estaba hecha.** Se tildaron los criterios que ya cumplieron otras tareas, con la evidencia:
  - [[ENT-01]], [[ENT-02]], [[ENT-04]] y [[ENT-05]]: los toasts y el `ConfirmModal` ya están, por `useEntityCrud` y `EntityCard`.
- Hallazgos que siguen abiertos:
  - [[PAG-04]]: `PurchaseCard` usa `window.confirm` para cancelar una compra, en contra de [[0015-front-notificaciones-toastify-y-confirm-modal]]. Queda primera en el plan.
  - Quedan emojis en títulos y textos: `Dashboard` de películas, `UserDashboard`, `MovieCard`, `genreFields` y `MoviePoster` (ENT y PAG-01).
  - [[AUT-05]]: ni el front ni el back exigen mayúscula y minúscula, como pide [[0020-contrasena-segura-en-back-y-front]]. Hoy solo se controla el largo, de 8 a 100.
  - [[BCK-07]]: 30 clases usan constructor primario y una sola usa campos `private readonly`.
  - [[BCK-14]]: quedan unas 120 líneas de comentarios en español en el back.
  - [[ENT-06]]: `MovieFunctionsPanel` sigue con 397 líneas y pide salas y películas en cada panel.
- [[BCK-12]] pasa a `hecha` (PR #28 mergeado).
- P-18 a medias: Thiago tiene Azure for Students y cree que la administra él solo.
- P-19: la defensa de Thiago es el 2026-12-14. Queda abierta la fecha del recuperatorio de Juan.

## Decisiones

- Pedido de Thiago: hacer todo lo pendiente antes del deploy, con fecha de corte el 2026-12-10. El plan queda en [[FIN]].

## Notas afectadas

- [[FIN]], [[preguntas-abiertas]], [[BCK-12]], [[ENT-01]], [[ENT-02]], [[ENT-04]], [[ENT-05]], [[PAG-04]]

## Pendientes

- Seguir el plan de [[FIN]], empezando por [[PAG-04]].

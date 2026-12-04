---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — GEN-06: tema oscuro de Bootstrap en toda la app

## Qué se hizo

- [[GEN-06]]: `data-bs-theme="dark"` va una sola vez en `<html>` (`frontend/index.html`) y se sacó de los 23 componentes que lo repetían.
- El `ConfirmModal` y la barra de ocupación de Reportes, que salían claros, ahora son oscuros.
- 247 tests, sin cambios.

## Decisiones

- Ninguna nueva: aplica [[0027-front-tema-oscuro-fijo-con-bootstrap]].

## Notas afectadas

- [[GEN-06]], [[frontend]] (regla 9 y tabla "Hoy → Objetivo"), [[FIN]].

## Pendientes

- Siguen [[CIE-02]], [[CIE-03]] y [[CIE-04]].
- La rama sale de la de [[PAG-06]] (#50), encadenada con #49, #48 y #47.

---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — CIE-03: index.css sin lo que no se usa

## Qué se hizo

- [[CIE-03]]: `index.css` pasa de 610 a 517 líneas. Se borraron las clases sin uso, las 7 variables propias de `:root` y el `.btn` que pisaba los botones de Bootstrap.
- Todos los colores usan las variables de Bootstrap (`var(--bs-warning)`, `var(--bs-secondary-color)`…); solo queda propio el fondo de la página.
- Se compararon capturas de antes y después de 13 pantallas: cambian los botones (ahora los de Bootstrap) y el color del menú lateral.

## Decisiones

- Ninguna nueva: sigue [[0016-front-ui-con-react-bootstrap]]. [[frontend]] suma la regla 10.

## Notas afectadas

- [[CIE-03]], [[frontend]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Mis entradas, Perfil y los layouts siguen con clases propias: quedan para la auditoría de [[CIE-04]].
- La rama sale de la de [[CIE-02]] (#52).

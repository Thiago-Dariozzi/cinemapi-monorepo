---
tipo: adr
id: "0027"
estado: aceptada
area: stack
fecha: 2026-12-01
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0027 — Front: tema oscuro fijo con Bootstrap, sin ThemeContext

## Contexto

La cátedra muestra un `ThemeContext` con `ToggleTheme` como ejemplo (§9), pero el profesor no lo pide (P-05, respondida por Thiago el 2026-12-01: "queda a criterio nuestro"). La app es oscura y, desde [[GEN-01]], cada componente de react-bootstrap lleva `data-bs-theme="dark"` por separado.

## Decisión

No se hace modo claro / oscuro. La app usa el modo de color oscuro de Bootstrap 5.3 en toda la página: `data-bs-theme="dark"` una sola vez en `<html>` (`frontend/index.html`), y se saca de los componentes. Los colores propios de `index.css` se van reemplazando por los de Bootstrap a medida que se migra cada pantalla.

## Alternativas descartadas

- `ThemeContext` + `ToggleTheme`: no se pide y suma un contexto y un modo claro que nadie usa.
- Seguir con `data-bs-theme` en cada componente: es fácil de olvidar y deja partes claras (por ejemplo, el `ConfirmModal`, que se abre fuera de la card).

## Consecuencias

Se descarta AUT-06. Tarea [[GEN-06]].

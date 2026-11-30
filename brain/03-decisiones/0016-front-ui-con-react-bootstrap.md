---
tipo: adr
id: "0016"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0016 — Front: UI con react-bootstrap y react-bootstrap-icons

## Contexto

Los inputs, botones, formularios y cards están hechos a mano, con 1665 líneas de CSS propio. La cátedra pide componentes de react-bootstrap y utilidades de Bootstrap "en lugar de CSS propio, siempre que se pueda" ([[catedra-frontend]] §4), e íconos de `react-bootstrap-icons` (§2).

## Decisión

Se usan `Card`, `Form`, `FormGroup`, `Row`, `Col`, `Button`, `Badge`, `Modal`, `Navbar`, `Table` y `Spinner`, más las utilidades de Bootstrap. Los errores de campo se muestran con `isInvalid` / `Form.Control.Feedback` (borde rojo). Los íconos vienen de `react-bootstrap-icons`, no son emojis. `index.css` queda solo para lo que Bootstrap no resuelve (por ejemplo, el mapa de butacas).

## Alternativas descartadas

- Mantener el CSS propio con BEM: no es lo que se evalúa.

## Consecuencias

Épicas GEN, ENT y PAG. [[CIE-03]] borra el CSS que ya no se usa.

---
tipo: adr
id: "0013"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0013 — Si la cátedra choca con una decisión vieja del proyecto, gana la cátedra

## Contexto

El `CLAUDE.md` y las skills del front tenían reglas propias que contradecían los apuntes oficiales: prohibían Context y librerías nuevas, y usaban CSS propio en lugar de react-bootstrap. El profesor corrige según cómo enseña.

## Decisión

Ante un choque, gana [[catedra-frontend]]. Las excepciones son las que el profesor pidió por escrito ([[0010-front-capa-api-separada]], [[0011-front-componentes-genericos]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]) y las registradas en un ADR aceptado. Para lo que la cátedra no cubre se usa [[react-oficial]].

## Alternativas descartadas

- Mantener las reglas propias: el código no sigue lo que se evalúa.

## Consecuencias

Genera las épicas BAS, AUT, GEN, ENT, PAG, CIE y MOB del [[backlog]].

---
tipo: indice
descripcion: Qué hay en _fuentes/ (documentos originales, solo lectura) y qué nota los reemplaza.
actualizado: 2026-11-30
---

# Fuentes (solo lectura)

Estos son los documentos originales de los que sale el vault. **No se editan**: los protege `.claude/settings.json`. Si alguno contradice una nota del vault, vale la nota ([[0002-brain-como-fuente-de-verdad]]).

| Archivo | Qué era | Reemplazado por |
|---|---|---|
| `backend-claude-md-original.md` | `CLAUDE.md` del repo CinemAPI en la entrega | [[backend]], [[como-trabajar]] |
| `frontend-claude-md-original.md` | `CLAUDE.md` del repo CinemAPIFront (contradecía a la cátedra en Context, toasts y CSS) | [[frontend]], [[0013-la-catedra-gana-sobre-decisiones-previas]] |
| `mobile-agents-md-original.md` | `AGENTS.md` que generó Expo (pedía Expo Router y TypeScript) | [[mobile]], [[0021-mobile-react-navigation]] |
| `backend-claude-settings-original.json`, `frontend-claude-settings-original.json` | Permisos de Claude Code de cada repo | `.claude/settings.json` de la raíz |
| `frontend-cambios-feedback-profe.md` | Los 4 puntos del feedback del profesor (inline, comentarios, carpetas, genéricos) | [[0010-front-capa-api-separada]], [[0011-front-componentes-genericos]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]] |
| `backend-auditoria.md`, `backend-hallazgos-iniciales.md` | Auditoría del back de octubre | [[backend]] (convenciones) |
| `frontend-auditoria.md`, `frontend-hallazgos-iniciales.md` | Auditoría del front de octubre (lotes 1 a 4) | [[backlog]] |
| `plan-entrega-final-2026-10.md` | Plan de la entrega final (27/10/2026), con tareas verticales | [[vision-y-alcance]], [[reglas-de-compra]], [[contrato-api]] |
| `backend-defensa.md` | Guía para la defensa: decisiones, demo y preguntas probables | [[vision-y-alcance]], [[reglas-de-compra]], [[reglas-de-catalogo]] |
| `plan-v1-correccion-catedra.md` | Revisión del front contra la cátedra (30/11/2026): hallazgos G1–G12 | [[backlog]], ADR 0013–0019 |
| `plan-v2-monorepo-brain.md` | Plan del monorepo y del vault | [[0001-monorepo-backend-frontend-mobile]], [[0002-brain-como-fuente-de-verdad]] |
| `veladapass-como-se-da-contexto.md` | Cómo da contexto a la IA el proyecto VeladaPass (modelo de este vault) | [[segundo-cerebro]] |

Los apuntes de la cátedra **no** están acá: son fuente de verdad viva y están en `05-catedra/` ([[catedra-frontend]]).

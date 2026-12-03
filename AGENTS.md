# AGENTS.md — CinemAPI

Instrucciones para cualquier agente (Claude Code u otro) y para cualquier persona que se sume al proyecto. `CLAUDE.md` solo apunta a este archivo.

**CinemAPI** es un sistema de gestión para un complejo de cines: una API en .NET (`backend/`), una web en React (`frontend/`) y una app Expo (`mobile/`). Es el proyecto de la materia Proyecto de Laboratorio (TUP, Universidad Austral, 2026).

## Arranque (en este orden, en cada sesión nueva)

0. **Trabajar sobre `dev`.** La rama por defecto del repo es `main`, y una sesión nueva puede arrancar ahí o en una rama que no tiene lo último de `dev`: ese vault y ese código están atrasados. Si la sesión no está en `dev` ni en una rama que salió de `dev`, o si el hook avisa que la rama está atrasada, lo primero es `git fetch origin dev` y pasarse a `dev` (o crear la rama de la tarea desde `origin/dev`), y recién ahí leer el vault y elegir tarea.
1. El hook `SessionStart` (`.claude/hooks/session-start.mjs`) ya carga en el contexto lo esencial del vault: el orden de lectura y la prioridad de fuentes de `brain/README.md`, la lista de decisiones, las preguntas abiertas y las tareas activas (`0024-contexto-de-sesion-con-hook-y-skill-tarea`). Si ese bloque no aparece en el contexto, leer `brain/README.md` y seguir su orden de lectura a mano.
2. Si hay una tarea, usar la skill `/tarea <ID>`: escribe en un archivo su nota, visión, glosario, cómo trabajar y todo lo que la tarea cita (cátedra, ADR, arquitectura), y avisa si una dependencia no está hecha. Ese archivo se lee entero. La lista "Notas leídas" que devuelve va en el PR.
   Sin tarea (una pregunta, una revisión), leer visión, glosario y cómo trabajar si hacen falta.
3. Recién después, leer el código.

`brain/` es la **fuente de verdad**. Si el código, un README o un documento de `brain/_fuentes/` contradicen una nota, vale la nota. Si la nota está desactualizada respecto del código (por ejemplo, el contrato de la API), se corrige la nota en el mismo PR y se avisa.

## Reglas

1. **Los ADR aceptados son vinculantes** (`brain/03-decisiones/`). Si lo que se pide choca con uno, avisar nombrando el ADR antes de seguir.
2. **Decisión nueva = ADR nuevo**, con `brain/_plantillas/adr.md`, sumado a `indice-decisiones.md`. Un ADR no se edita para cambiarlo: se crea otro que lo reemplaza.
3. **Prioridad de fuentes:** pedido explícito de alguien del equipo > ADR aceptado > apuntes de la cátedra (`05-catedra/catedra-frontend.md` para front y mobile) > documentación oficial (`05-catedra/react-oficial.md`, learn.microsoft.com, docs.expo.dev) > **preguntar**.
4. **Nada inventado.** Lo marcado `[A DEFINIR]` (`brain/06-preguntas-abiertas/preguntas-abiertas.md`) no se completa con un valor supuesto. Tampoco se suponen campos ni rutas de la API: se verifican en `backend/` y en `brain/04-arquitectura/contrato-api.md`.
5. **Stack cerrado.** No se agregan librerías ni paquetes que no estén en la cátedra o en un ADR sin preguntar (`brain/04-arquitectura/stack.md`). En el front: nada de TypeScript, class components, Redux, Tailwind ni axios. En el mobile: nada de Expo Router ni TypeScript.
6. **Ramas** (`0004-ramas-main-y-dev`): nunca hacer commit directo en `main`. Las tareas salen de `dev` en su rama y vuelven a `dev` por PR; `dev` pasa a `main` cada tanto por PR `release: ...`.
7. **Estado de las tareas:** vive solo en el frontmatter de la nota de la tarea y se cierra en el mismo PR que el código (`brain/como-trabajar.md`).
8. **Cambios de reglas junto al código:** un cambio de regla de negocio, de contrato o de stack va en el mismo PR que el código que lo implementa, con el vault actualizado.
9. **Commits sin coautoría de LLMs:** ningún commit ni PR lleva `Co-Authored-By` de un modelo ni líneas del tipo "Generated with" (`0003-commits-sin-coautoria-de-llms`). Conventional Commits en español con el ID de la tarea: `feat(BAS-02): ...`.
10. **Bitácora:** una sesión con cambios relevantes deja una nota en `brain/07-bitacora/` con `_plantillas/sesion.md`.
11. **Idioma:** documentación y UI en español rioplatense; código, identificadores y nombres de archivo de código en inglés. En el front, sin comentarios en español (`0012-...`).
12. **Links:** `[[X]]` es `X.md` dentro de `brain/`; los nombres de nota son únicos. Fuera de Obsidian: `find brain -name "X.md"`.
13. **Revisión liviana antes de mergear** (`0023-revision-liviana-con-verificacion-automatica`): quien abre el PR corre todo lo mecánico (DoD y prueba en el navegador o contra la API) y lo informa en "Ya verificado", diciendo también qué no pudo verificar. Además completa la "Revisión rápida" de `.github/pull_request_template.md`: de 1 a 4 pasos para probar y de 1 a 3 archivos para mirar. Las dos secciones se copian en la nota de la tarea, y la revisión rápida **se le muestra a la persona en el chat antes de mergear**. Procedimiento: `brain/como-revisar.md`.
14. **Secretos:** nunca en el repo ni en el vault (user-secrets en el back, `.env.local` en el front).

## Mapa del repo

```
AGENTS.md            este archivo
CLAUDE.md            @AGENTS.md
README.md            para personas: cómo levantar todo
.claude/             settings, hook de formato, skills y agentes revisores (compartidos por las tres carpetas)
backend/             API .NET 10 (Clean Architecture) → brain/04-arquitectura/backend.md
frontend/            web React 19 + Vite → brain/04-arquitectura/frontend.md
mobile/              app Expo → brain/04-arquitectura/mobile.md
brain/               vault de Obsidian: producto, dominio, decisiones, arquitectura, cátedra, backlog
```

## Definition of Done por carpeta

| Carpeta | Comandos |
|---|---|
| `frontend/` | `npm run lint` · `npm run build` · `npm run test` + probar a mano con `npm run dev` |
| `backend/` | `dotnet build CinemAPI.slnx` · `dotnet test CinemAPI.slnx` · `dotnet format CinemAPI.slnx --verify-no-changes` |
| `mobile/` | `npx expo start` y probar en Expo Go |

El CI (`.github/workflows/`) repite esta DoD en cada PR a `dev` / `main`. Detalle en `brain/como-trabajar.md`. Cómo revisar un PR antes de mergearlo: `brain/como-revisar.md`.

## Skills y agentes (`.claude/`)

| Para | Usar |
|---|---|
| Tomar o retomar una tarea con todo su contexto | `/tarea <ID>` |
| Escribir o modificar `.js` / `.jsx` del front | skill `react-catedra` |
| Tests del front | skill `testing-react` |
| ABM nuevo en el front | `/nueva-pantalla-crud` |
| C#, capas, EF Core y tests del back | skills `dotnet-csharp`, `clean-architecture`, `efcore-data`, `testing-dotnet`; entidad nueva: `/nueva-entidad` |
| Revisar un cambio mediano o grande | agentes `revisor-frontend` / `revisor-backend` |
| Auditoría completa | `/auditar-frontend`, `/auditar-backend` |

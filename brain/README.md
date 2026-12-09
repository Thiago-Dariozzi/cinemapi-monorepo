---
tipo: indice
descripcion: Punto de entrada del vault. Qué es CinemAPI, en qué orden leer y dónde está cada cosa.
actualizado: 2026-11-30
---

# brain — segundo cerebro de CinemAPI

Este vault de Obsidian es la **fuente de verdad** del proyecto ([[0002-brain-como-fuente-de-verdad]]). Lo que diga una nota vale más que el historial de chats, los README de cada carpeta o los archivos de `_fuentes/`.

**CinemAPI** es un sistema de gestión para un complejo de cines: cartelera pública, compra de entradas con butaca numerada, panel del staff (catálogo, ventas, reportes, usuarios, cargos) y una app móvil. Es el proyecto de la materia **Proyecto de Laboratorio** (TUP, Universidad Austral, Rosario, 2026). Ver [[vision-y-alcance]].

## Orden de lectura en una sesión nueva

1. [[vision-y-alcance]]: qué es CinemAPI y qué entra.
2. [[glosario]]: qué significa cada término y cómo se llama en el código.
3. [[indice-decisiones]]: lo decidido no se reabre sin pedido explícito.
4. [[preguntas-abiertas]]: lo que **no** se puede inventar.
5. [[como-trabajar]]: cómo tomar, hacer y cerrar una tarea, y cómo se usan las ramas. Para revisar un PR antes de mergearlo: [[como-revisar]].
6. Según la tarea:
   - su nota en `08-backlog/tareas/`;
   - las reglas de la cátedra: [[catedra-frontend]] para front y mobile, y [[react-oficial]] para lo que la cátedra no cubre; [[catedra-backend]] y [[dotnet-oficial]] para el back;
   - la nota de arquitectura que corresponda: [[backend]], [[frontend]], [[mobile]], [[contrato-api]], [[testing-backend]], [[testing-frontend]] o [[deploy]].

## Prioridad cuando dos fuentes chocan

1. Pedido explícito de una persona del equipo en la sesión.
2. ADR con `estado: aceptada` ([[indice-decisiones]]). Acá también entra el feedback escrito del profesor.
3. Apuntes de la cátedra (`05-catedra/`), según [[0013-la-catedra-gana-sobre-decisiones-previas]].
4. Documentación oficial: react.dev ([[react-oficial]]), learn.microsoft.com para .NET ([[dotnet-oficial]]) y docs.expo.dev para el mobile.
5. Si nada de eso lo cubre: **preguntar** y anotarlo en [[preguntas-abiertas]].

## Mapa del vault

| Carpeta | Qué hay |
|---|---|
| `00-inbox/` | Notas sin clasificar (Obsidian crea acá las nuevas) |
| `01-producto/` | [[vision-y-alcance]], [[glosario]], [[actores-y-roles]], [[pantallas-por-rol]], [[guia-de-defensa]] |
| `02-dominio/` | [[entidades-y-estados]], [[reglas-de-compra]], [[reglas-de-catalogo]], [[reglas-de-usuarios-y-roles]] |
| `03-decisiones/` | ADR numerados + [[indice-decisiones]] |
| `04-arquitectura/` | [[stack]], [[backend]], [[frontend]], [[mobile]], [[contrato-api]], [[testing-backend]], [[testing-frontend]], [[deploy]], [[segundo-cerebro]] |
| `05-catedra/` | [[catedra-frontend]] (literal), [[react-oficial]], [[catedra-backend]] (literal), [[dotnet-oficial]], [[consigna-entrega-final]], [[devolucion-profesores-2026-12-01]] |
| `06-preguntas-abiertas/` | [[preguntas-abiertas]]: todo lo `[A DEFINIR]` |
| `07-bitacora/` | Una nota por sesión con cambios relevantes |
| `08-backlog/` | [[backlog]], épicas y tareas (el estado vive en el frontmatter de cada tarea) |
| `_plantillas/` | adr, nota, sesion, tarea |
| `_fuentes/` | Documentos originales, **solo lectura** (ver [[fuentes]]) |

## Cómo se resuelven los links

`[[X]]` es el archivo `X.md` dentro de `brain/`, en cualquier carpeta: los nombres de nota son únicos. Fuera de Obsidian se busca por nombre de archivo, por ejemplo `find brain -name "glosario.md"`.

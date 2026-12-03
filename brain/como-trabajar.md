---
tipo: guia
descripcion: Cómo tomar, hacer y cerrar una tarea del backlog, y cómo se usan las ramas main y dev.
actualizado: 2026-12-03
---

# Cómo trabajar

## Ramas ([[0004-ramas-main-y-dev]])

| Rama | Para qué | Quién escribe |
|---|---|---|
| `main` | Versión estable: lo que se muestra o se entrega. Se mantiene limpia | Solo por merge desde `dev`, cada bastante tiempo y con todo en verde |
| `dev` | Trabajo diario. Integra todas las tareas | Merge de cada rama de tarea |
| `<id-de-tarea>-<descripcion>` | Una tarea del backlog, por ejemplo `bas-02-toasts` | Quien toma la tarea. Sale de `dev` y vuelve a `dev` |

- Nunca se hace commit directo en `main`.
- Cada tarea tiene su rama, que sale de `dev` y vuelve a `dev` por pull request.
- El paso de `dev` a `main` también va por pull request, con el título `release: <qué incluye>`, y se anota en la bitácora.
- La rama por defecto del repo en GitHub sigue siendo `main`, y una sesión nueva de Claude Code en la nube puede arrancar ahí. Por eso lo primero de cada sesión es pasarse a `dev` (paso 0 del arranque en `AGENTS.md`), y el hook `SessionStart` avisa si la rama no tiene lo último de `dev`. El 2026-12-03 una sesión leyó el vault viejo de `main` y rehízo BAS-01, que ya estaba hecha ([[FND-12]]). Para que `main` tenga ese paso 0 y el hook, hace falta un `release:` de `dev` a `main`.

## Pasos para una tarea

1. **Elegir la tarea** en `08-backlog/tareas/`: que tenga `estado: pendiente` y que todo lo de `depende_de` esté en `estado: hecha`. Si algo no lo está, avisar.
2. **Leer el contexto**, en este orden. Con Claude Code, la skill `/tarea <ID>` carga todo esto de una vez y devuelve la lista de notas leídas ([[0024-contexto-de-sesion-con-hook-y-skill-tarea]]):
   1. La nota completa de la tarea: descripción y criterios de aceptación.
   2. Las reglas que cita, como [[catedra-frontend]] §n o un ADR.
   3. La nota de arquitectura que corresponda ([[frontend]], [[backend]], [[mobile]]) y el [[contrato-api]] si toca datos del back.
   4. El [[indice-decisiones]], para no contradecir nada aceptado.
3. **Marcar la tarea**: `estado: en curso` y la fecha de hoy en `actualizado`. Crear la rama desde `dev`.
4. **Implementar** siguiendo la cátedra y los ADR. Regla *boy scout*: en cada archivo que se toca se corrige también el estilo (4 espacios, comillas dobles, `;`, sin comentarios en español en el front).
5. **Verificar**: la Definition of Done de abajo y cada criterio de aceptación. Si uno no se cumple, se anota en "Notas" y la tarea no se marca como hecha.
6. **Abrir el PR a `dev`** con la plantilla (`.github/pull_request_template.md`) completa ([[0023-revision-liviana-con-verificacion-automatica]]):
   - **"Notas leídas"**: las notas de `brain/` que leíste para la tarea (la lista que devuelve `/tarea`, más lo que hayas leído aparte).
   - **"Ya verificado"**: lo que corriste (DoD, prueba en el navegador o contra la API), con el resultado y lo que **no** pudiste verificar.
   - **"Revisión rápida"**: de 1 a 4 pasos para probar y de 1 a 3 archivos para mirar.
   - Las tres secciones se copian en "Cómo revisar" de la tarea. Si la tarea la hizo la IA, la IA **muestra la revisión rápida en el chat** antes del merge.
7. **Revisar y mergear:** la otra persona hace la revisión rápida de [[como-revisar]] (unos 5 minutos). Con el CI en rojo o sin revisión, no se mergea.
8. **Cerrar**, en el mismo PR que el código:
   - tildar los criterios cumplidos;
   - poner `estado: en revision` al abrir el PR y `estado: hecha` cuando se mergea, con la fecha;
   - agregar el link al PR en "Notas";
   - si cambió una decisión, crear un ADR nuevo y actualizar [[indice-decisiones]];
   - si la sesión dejó algo relevante, escribir una nota en `07-bitacora/`.

## Definition of Done

| Carpeta | Comandos (sin errores ni warnings nuevos) | Además |
|---|---|---|
| `frontend/` | `npm run lint` · `npm run build` · `npm run test` | Probar a mano la ruta tocada con `npm run dev` |
| `backend/` | `dotnet build CinemAPI.slnx` · `dotnet test CinemAPI.slnx` · `dotnet format CinemAPI.slnx --verify-no-changes` | Si cambió el modelo de EF, una migración con nombre descriptivo. Los tests de integración usan LocalDB (Windows) |
| `mobile/` | `npx expo start` y probar en Expo Go | Ver [[mobile]] |

El CI ([[FND-04]]) repite esta DoD en cada PR a `dev` / `main`: workflow **Frontend** si cambió `frontend/` y **Backend** si cambió `backend/`. Con una ✗ roja no se mergea.

Una tarea que toca el back y el front a la vez (por ejemplo, un cambio de contrato) se cierra con la DoD de las dos carpetas y actualizando [[contrato-api]].

## Estados de una tarea

`pendiente` → `en curso` → `en revision` → `hecha`, más `bloqueada`. El estado vive **solo** en el frontmatter de la tarea: ni las épicas ni el [[backlog]] lo repiten.

Para ver los estados fuera de Obsidian:

```bash
grep -l "estado: en curso" brain/08-backlog/tareas/*.md
grep -L "estado: hecha" brain/08-backlog/tareas/*.md
```

## Revisión antes de mergear

Quien revisa no repite lo mecánico: mira que el CI esté en verde, prueba los pasos de "Revisión rápida" y mira los archivos marcados. Detalle en [[como-revisar]].

## Commits

- [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español, con el ID de la tarea en el alcance: `feat(BAS-02): toasts con react-toastify`.
- **Sin coautoría de LLMs**: ni `Co-Authored-By` de un modelo ni líneas del tipo "Generated with" ([[0003-commits-sin-coautoria-de-llms]]).
- **Autor**: la persona que trabaja, Thiago o Juan, también cuando el commit lo hace Claude (P-08, decidido el 2026-12-01). En una sesión de Claude en la nube, al empezar se le dice quién trabaja y Claude configura git con ese nombre y el email *noreply* de GitHub, así no queda un email personal en el repo:
  - Thiago: `Thiago Dariozzi` · `179756719+Thiago-Dariozzi@users.noreply.github.com`
  - Juan: su nombre · `184786433+JuanVilla7@users.noreply.github.com`

## Cómo se cambia una decisión

1. Crear un ADR con `_plantillas/adr.md` y el siguiente número libre (ver [[indice-decisiones]]).
2. Completar `reemplaza` en el ADR nuevo.
3. En el anterior: `estado: reemplazada` y `reemplazada_por`.
4. Actualizar la tabla de [[indice-decisiones]].

## Tarea nueva

Usar `_plantillas/tarea.md` con el siguiente número de la épica (por ejemplo `ENT-07`) y sumarla a la nota de la épica.

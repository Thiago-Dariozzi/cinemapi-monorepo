---
tipo: guia
descripcion: Cómo se revisa un PR antes de mergearlo (revisión rápida) y qué verifica antes quien lo abre.
actualizado: 2026-12-01
---

# Cómo revisar un PR

La revisión se reparte así ([[0023-revision-liviana-con-verificacion-automatica]]):

| Quién | Qué hace |
|---|---|
| **Quien abre el PR** (la persona o la IA que hizo la tarea) | Corre todo lo mecánico (DoD, prueba en el navegador o contra la API) y lo informa en "Ya verificado", diciendo también **qué no pudo verificar** |
| **El CI** ([[FND-04]]) | Repite lint, build y tests del front, y build, tests (con integración en LocalDB) y format del back en cada push. En el PR se ve un ✓ verde o una ✗ roja |
| **Quien revisa** | La **revisión rápida**: unos 5 minutos |

## Revisión rápida (quien revisa)

1. **Abrir el PR** y mirar que los checks estén en verde (✓). Si hay una ✗, no se mergea: se avisa a quien lo abrió.
2. **Leer "Qué cambia", "Notas leídas" y "Ya verificado".** Si falta una nota que la tarea cita (un ADR, la cátedra), preguntar por qué. Si dice que algo no se pudo verificar (por ejemplo, contra el back real), eso es lo que más conviene probar.
3. **Probar los pasos de "Probar"** (máximo 4). Solo hace falta tener el monorepo clonado:
   ```bash
   git fetch origin
   git switch <rama-del-pr>
   ```
   Después, según lo que diga el PR: `npm install` y `npm run dev` en `frontend/`, y/o `dotnet run --project WebApi --launch-profile http` en `backend/`. Si el PR dice que no hace falta levantar nada, se saltea este paso.
4. **Mirar los archivos de "Mirar en el código"** (máximo 3) en *Files changed*.
5. **Decidir:**
   - **Todo bien:** *Review changes* → *Approve* → *Merge pull request*.
   - **Algo mal:** *Request changes*, con qué paso y qué pasó.
6. **Al terminar:** `git switch dev` y `git pull`.

## Qué tiene que traer el PR (quien lo abre)

- **Notas leídas:** las notas de `brain/` que se leyeron para la tarea. La skill `/tarea <ID>` arma la lista ([[0024-contexto-de-sesion-con-hook-y-skill-tarea]]).
- **Ya verificado:**
  - el resultado del CI;
  - qué se probó a mano o con Playwright, y el resultado;
  - qué **no** se pudo verificar.
- **Revisión rápida:**
  - de 1 a 4 pasos de prueba en una tabla (Paso · Dónde · Qué hacer · Qué tendría que pasar), con rutas y textos reales;
  - de 1 a 3 archivos para mirar, cada uno con qué buscar.
- Si la tarea la hizo la IA, la IA **muestra esta revisión rápida en el chat** antes del merge.

### Ejemplo

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` | Crear "Terror" | Aviso verde "Género creado" y la card nueva arriba |
| 2 | Card "Terror" | Eliminar → "Sí, deseo eliminarlo" | Aviso verde y la card desaparece |

Mirar en el código:

- `components/catalog/genreDashboard/GenreDashboard.jsx`: el toast en `handleAddGenre` y el `ConfirmModal` al borrar.

## Si algo falla después del merge

Se avisa en el chat o en un issue, y se crea una tarea de corrección (`fix`) en el backlog. No se revierte a mano en `dev`.

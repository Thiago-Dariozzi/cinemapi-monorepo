---
tipo: guia
descripcion: Paso a paso para revisar un PR antes de mergearlo, y qué tiene que traer la guía de revisión de cada tarea.
actualizado: 2026-11-30
---

# Cómo revisar un PR

Ningún PR se mergea sin revisarlo antes con su **guía de revisión**: un paso a paso escrito en la descripción del PR, en la sección "Cómo revisar" ([[0022-guia-de-revision-en-cada-pr]]). Lo escribe quien hizo la tarea (o la IA que la implementó), y lo sigue la otra persona del equipo.

## Paso a paso (siempre igual)

1. **Leer el PR:** qué tarea es, qué cambia y la guía "Cómo revisar". Abrir también la nota de la tarea (`brain/08-backlog/tareas/<ID>.md`) para tener a mano los criterios de aceptación.
2. **Bajar la rama** en tu máquina:
   ```bash
   git fetch origin
   git switch <rama-del-pr>
   ```
3. **Correr los comandos** de la carpeta que cambió (la guía dice cuáles):
   - `frontend/`: `npm install` (solo si cambió `package.json`), `npm run lint`, `npm run build`, `npm run test`.
   - `backend/`: `dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`.

   Si algo da error, ahí termina la revisión: se comenta en el PR.
4. **Levantar la app** (si la guía lo pide):
   - Back: `dotnet run --project WebApi --launch-profile http`, desde `backend/`.
   - Front: `npm run dev`, desde `frontend/` (abre `http://localhost:5173`).
5. **Seguir la prueba a mano de la guía, fila por fila:** entrar a la pantalla, hacer lo que dice y comparar con "Qué tendría que pasar". Si algo no coincide, anotar el número de fila.
6. **Mirar el código en GitHub**, en la pestaña *Files changed*: empezar por los archivos que la guía marca como importantes y revisar la lista corta de abajo.
7. **Revisar la nota de la tarea:** los criterios cumplidos tienen que estar tildados, `estado: en revision` y nada del vault desactualizado.
8. **Decidir:**
   - **Todo bien:** *Review changes* → *Approve* → *Merge pull request* (a `dev`).
   - **Algo mal:** *Request changes*, con un comentario por problema: qué paso de la guía, qué esperabas y qué pasó.
9. **Después del merge**, en tu máquina:
   ```bash
   git switch dev
   git pull
   ```

## Lista corta para el código (paso 6)

- [ ] Componentes con arrow function, props desestructuradas, `handleXxx` / `onXxx`, 4 espacios, comillas dobles y `;` ([[catedra-frontend]] §4).
- [ ] Nada de `alert`, `window.confirm`, `style={{...}}`, comentarios en español ni `console.log`.
- [ ] Cada alta, edición o baja tiene un toast; los errores se muestran al usuario.
- [ ] `fetch` solo en `src/api/`; los campos coinciden con [[contrato-api]].
- [ ] Componentes nuevos en su carpeta camelCase.
- [ ] Si cambió una regla o una decisión: el vault está actualizado en el mismo PR (nota de dominio, ADR).
- [ ] Ningún test borrado ni salteado.
- [ ] Ningún commit con `Co-Authored-By` de un modelo ni "Generated with".

## Qué tiene que traer la guía de cada PR

La escribe quien cierra la tarea, en la sección "Cómo revisar" de la plantilla del PR (`.github/pull_request_template.md`), y la copia en "Notas" de la tarea. Lo mínimo:

| Parte | Qué poner |
|---|---|
| Rama y comandos | El nombre de la rama y qué comandos correr (y en qué carpeta) |
| Antes de probar | Si hace falta algo: `npm install`, una migración, un usuario con cierto rol, datos cargados |
| Prueba a mano | Tabla **Paso · Dónde · Qué hacer · Qué tendría que pasar**, con rutas reales (`/admin/generos`) y textos reales de botones y mensajes |
| Qué mirar en el código | 2 a 5 archivos clave y qué buscar en cada uno |
| Qué no cambió | Lo que no hace falta revisar, para no perder tiempo |
| Riesgos | Qué podría haberse roto en otra pantalla, y cómo comprobarlo |

Escrita en español simple, con pasos que se puedan seguir sin haber hecho la tarea.

### Ejemplo de prueba a mano

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/login` | Entrar con `admin@cinemapi.com` | Va a `/admin/peliculas` |
| 2 | `/admin/generos` | Escribir "Terror" y tocar "Guardar Género" | Aparece un aviso verde "Género creado" y la card nueva arriba de todo |
| 3 | Card "Terror" | Tocar "Eliminar" | Se abre un modal "¿Desea eliminarlo?"; al tocar "Cancelar" no pasa nada |
| 4 | Card "Terror" | "Eliminar" → "Sí, deseo eliminarlo" | Aviso verde y la card desaparece |
| 5 | Con el back apagado | Recargar `/admin/generos` | Aviso rojo con el error (no una pantalla en blanco) |

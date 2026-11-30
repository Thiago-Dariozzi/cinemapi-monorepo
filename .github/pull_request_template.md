<!-- Título del PR: <ID-tarea>: <qué hace>. Ejemplo: "BAS-02: toasts con react-toastify" -->

## Tarea

- Nota: `brain/08-backlog/tareas/<ID>.md`
- Rama: `<id>-<descripcion>` → `dev`

## Qué cambia

<!-- 2 o 3 líneas, en español simple. -->

## Cómo revisar (paso a paso)

<!-- Obligatorio (ADR-0022). Procedimiento general en brain/como-revisar.md. -->

**1. Bajar la rama y correr los comandos**

```bash
git fetch origin
git switch <rama>
cd frontend          # o backend
npm run lint && npm run build && npm run test
```

**2. Antes de probar** <!-- npm install, migración, usuario con cierto rol, datos… o "nada" -->

**3. Prueba a mano**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | | | |

**4. Qué mirar en el código**

- `ruta/archivo`: qué buscar.

**5. Qué no cambió** <!-- lo que no hace falta revisar -->

**6. Riesgos** <!-- qué otra pantalla podría haberse roto y cómo comprobarlo -->

## Checklist de quien abre el PR

- [ ] DoD de la carpeta en verde (`brain/como-trabajar.md`).
- [ ] Criterios de aceptación tildados y `estado: en revision` en la nota de la tarea.
- [ ] Esta guía copiada en "Notas" de la tarea.
- [ ] Si cambió una regla o una decisión: el vault está actualizado (nota de dominio, ADR, `contrato-api`).
- [ ] Sin `Co-Authored-By` de un modelo ni "Generated with" (ADR-0003).

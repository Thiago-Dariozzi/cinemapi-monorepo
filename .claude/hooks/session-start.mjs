// Hook SessionStart de Claude Code: al arrancar cada sesión (startup, resume, clear y compact)
// imprime el contexto base del vault para que entre seguro, sin depender de que el agente lo lea.
// Lo que sale por stdout se suma al contexto de la sesión. Nunca frena la sesión: ante cualquier
// problema avisa y sale con código 0. Funciona en Windows, macOS y Linux (ADR-0024).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

const NOTES = [
  "brain/README.md",
  "brain/01-producto/vision-y-alcance.md",
  "brain/01-producto/glosario.md",
  "brain/03-decisiones/indice-decisiones.md",
  "brain/06-preguntas-abiertas/preguntas-abiertas.md",
  "brain/como-trabajar.md",
];

const TASKS_DIR = "brain/08-backlog/tareas";
const ACTIVE_STATES = ["en curso", "en revision", "bloqueada"];

const stripFrontmatter = (text) => text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim();

const frontmatterValue = (text, key) => {
  const match = text.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
  return match ? match[1].trim().replace(/^"(.*)"$/, "$1") : "";
};

const readNote = (relativePath) => {
  const file = path.join(root, relativePath);
  if (!existsSync(file)) {
    return `> Aviso: no se encontró \`${relativePath}\`.`;
  }
  return `<nota ruta="${relativePath}">\n${stripFrontmatter(readFileSync(file, "utf8"))}\n</nota>`;
};

const activeTasks = () => {
  const dir = path.join(root, TASKS_DIR);
  if (!existsSync(dir)) {
    return "> Aviso: no se encontró la carpeta de tareas.";
  }
  const rows = readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => readFileSync(path.join(dir, name), "utf8"))
    .map((text) => ({
      id: frontmatterValue(text, "id"),
      title: frontmatterValue(text, "titulo"),
      state: frontmatterValue(text, "estado"),
    }))
    .filter((task) => ACTIVE_STATES.includes(task.state))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((task) => `- ${task.id} (${task.state}): ${task.title}`);
  return rows.length > 0 ? rows.join("\n") : "- Ninguna.";
};

const main = () => {
  const sections = [
    "# Contexto de CinemAPI cargado por el hook SessionStart (ADR-0024)",
    "Estas notas de brain/ ya están en tu contexto: no hace falta volver a leerlas. brain/ es la fuente de verdad.",
    "Para una tarea, usá la skill /tarea <ID>: carga su nota y todo lo que cita antes de tocar código.",
    ...NOTES.map(readNote),
    `## Tareas en curso, en revisión o bloqueadas (según el frontmatter de ${TASKS_DIR}/)\n\n${activeTasks()}`,
  ];
  process.stdout.write(`${sections.join("\n\n")}\n`);
};

try {
  main();
} catch (error) {
  process.stdout.write(`> Aviso: el hook SessionStart no pudo cargar el contexto de brain/ (${error.message}). Leé brain/README.md a mano.\n`);
}
process.exit(0);

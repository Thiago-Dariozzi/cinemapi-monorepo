// Hook SessionStart de Claude Code: al arrancar cada sesión (startup, resume, clear y compact)
// imprime lo esencial del vault para que entre seguro en el contexto, sin depender de que el
// agente lo lea. Claude Code mete en el contexto la salida de un hook solo si es corta (si pasa
// de unos 10.000 caracteres deja una vista previa y guarda el resto en un archivo), así que la
// salida se mantiene por debajo de MAX_CHARS. Lo largo (visión, glosario, cómo trabajar) lo
// carga la skill /tarea. Nunca frena la sesión: ante cualquier problema avisa y sale con
// código 0. Funciona en Windows, macOS y Linux (ADR-0024).
// Si la sesión arranca en main o en una rama que no tiene lo último de dev, avisa primero: el vault
// de esa rama está atrasado y las tareas que figuran como pendientes pueden estar hechas (FND-12).
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const MAX_CHARS = 9000;
const TASKS_DIR = "brain/08-backlog/tareas";
const ACTIVE_STATES = ["en curso", "en revision", "bloqueada"];

const read = (relativePath) => {
  const file = path.join(root, relativePath);
  return existsSync(file) ? readFileSync(file, "utf8").replace(/\r\n/g, "\n") : null;
};

const stripFrontmatter = (text) => text.replace(/^---\n[\s\S]*?\n---\n/, "").trim();

const frontmatterValue = (text, key) => {
  const match = text.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
  return match ? match[1].trim().replace(/^"(.*)"$/, "$1") : "";
};

const section = (text, heading) => {
  const start = text.indexOf(`## ${heading}`);
  if (start === -1) return "";
  const next = text.indexOf("\n## ", start + 3);
  return text.slice(start, next === -1 ? undefined : next).trim();
};

const missing = (relativePath) => `> Aviso: no se encontró \`${relativePath}\`. Leelo a mano si existe con otro nombre.`;

const git = (...args) => execFileSync("git", args, { cwd: root, stdio: ["ignore", "pipe", "ignore"], timeout: 15000 })
  .toString()
  .trim();

const hasRef = (ref) => {
  try {
    git("rev-parse", "--verify", "--quiet", ref);
    return true;
  } catch {
    return false;
  }
};

// Exit code 1 of merge-base --is-ancestor means "no"; anything else (no git, no history) is unknown.
const containsDev = () => {
  try {
    git("merge-base", "--is-ancestor", "origin/dev", "HEAD");
    return true;
  } catch (error) {
    return error.status === 1 ? false : null;
  }
};

const branchWarning = () => {
  let branch;
  try {
    branch = git("rev-parse", "--abbrev-ref", "HEAD");
  } catch {
    return null;
  }
  if (branch === "dev") return null;
  if (!hasRef("origin/dev")) {
    try {
      git("fetch", "--quiet", "origin", "dev:refs/remotes/origin/dev");
    } catch {
      // Without network or without the dev branch there is nothing to compare against.
    }
  }
  const upToDate = hasRef("origin/dev") ? containsDev() : null;
  if (branch !== "main" && upToDate !== false) return null;
  return [
    `> **Aviso: esta sesión está en ${branch === "HEAD" ? "un commit suelto" : `la rama \`${branch}\``}, que no tiene lo último de \`dev\`.**`,
    "> El vault y el código de esta rama están atrasados: una tarea que acá figura como pendiente puede estar hecha en `dev`.",
    "> Antes de elegir o empezar una tarea, pasate a `dev` (`git fetch origin dev && git checkout dev`) y las tareas salen de ahí ([[0004-ramas-main-y-dev]]).",
  ].join("\n");
};

const readingOrder = () => {
  const text = read("brain/README.md");
  if (!text) return missing("brain/README.md");
  return [section(text, "Orden de lectura"), section(text, "Prioridad cuando dos fuentes chocan")].join("\n\n");
};

const decisions = () => {
  const text = read("brain/03-decisiones/indice-decisiones.md");
  if (!text) return missing("brain/03-decisiones/indice-decisiones.md");
  const rows = text
    .split("\n")
    .filter((line) => line.startsWith("| [["))
    .map((line) => line.split("|").map((cell) => cell.trim()))
    .map((cells) => {
      const id = (cells[1].match(/\|?(\d{4})\]\]$/) ?? cells[1].match(/(\d{4})/) ?? ["", "?"])[1];
      return `- ${id}: ${cells[3]} (${cells[5]})`;
    });
  const next = (text.match(/Siguiente número libre: \*\*(\d{4})\*\*/) ?? ["", "?"])[1];
  return [
    "## Decisiones (ADR en brain/03-decisiones/; las aceptadas son vinculantes)",
    ...rows,
    `Siguiente número libre: ${next}.`,
  ].join("\n");
};

const openQuestions = () => {
  const text = read("brain/06-preguntas-abiertas/preguntas-abiertas.md");
  if (!text) return missing("brain/06-preguntas-abiertas/preguntas-abiertas.md");
  const open = stripFrontmatter(text)
    .split("\n")
    .filter((line) => !line.startsWith("| ~~"))
    .join("\n");
  return `${open.replace(/^# .*\n+/, "## Preguntas abiertas (no se inventa: se pregunta; las resueltas están en la nota)\n\n")}`;
};

const professorsFeedback = () => {
  const text = read("brain/05-catedra/devolucion-profesores-2026-12-01.md");
  if (!text) return missing("brain/05-catedra/devolucion-profesores-2026-12-01.md");
  return stripFrontmatter(text).replace(/^# .*\n+/, "## Devolución de los profesores (criterio para todo el código)\n\n");
};

const activeTasks = () => {
  const dir = path.join(root, TASKS_DIR);
  if (!existsSync(dir)) return missing(TASKS_DIR);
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
  return `## Tareas en curso, en revisión o bloqueadas\n\n${rows.length > 0 ? rows.join("\n") : "- Ninguna."}`;
};

const main = () => {
  const output = [
    branchWarning(),
    "# Contexto de CinemAPI (hook SessionStart, ADR-0024)",
    "brain/ es la fuente de verdad. Esto es lo esencial del vault; no hace falta releerlo.",
    "Para trabajar en una tarea, usá primero la skill /tarea <ID>: carga la tarea, lo que cita, visión, glosario y cómo trabajar.",
    readingOrder(),
    decisions(),
    professorsFeedback(),
    openQuestions(),
    activeTasks(),
  ]
    .filter(Boolean)
    .join("\n\n");
  const text = output.length > MAX_CHARS
    ? `${output.slice(0, MAX_CHARS)}\n\n> Aviso: el contexto se cortó en ${MAX_CHARS} caracteres. Leé brain/README.md, indice-decisiones y preguntas-abiertas a mano.`
    : output;
  process.stdout.write(`${text}\n`);
};

try {
  main();
} catch (error) {
  process.stdout.write(`> Aviso: el hook SessionStart no pudo cargar el contexto de brain/ (${error.message}). Leé brain/README.md a mano.\n`);
}
process.exit(0);

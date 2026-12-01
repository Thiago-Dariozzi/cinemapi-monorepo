// Arma el contexto de una tarea del backlog para la skill /tarea (ADR-0024).
// Uso: node .claude/skills/tarea/contexto.mjs <ID>   (por ejemplo GEN-03)
// Escribe en un archivo temporal la nota de la tarea, el estado de sus dependencias, visión,
// glosario y cómo trabajar, cada nota de brain/ que enlaza y las notas de arquitectura y cátedra
// que corresponden a los archivos que toca. Por stdout imprime solo la ruta del archivo, las
// dependencias y la lista de notas leídas, para que la salida no se corte.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const brain = path.join(root, "brain");
const TASK_ID = /^[A-Z]{3}-\d{2}$/;
const EPIC_ID = /^[A-Z]{3}$/;
const SKIPPED_DIRS = new Set(["_fuentes", "_plantillas", ".obsidian"]);

const LOADED_BY_HOOK = new Set(["README", "indice-decisiones", "preguntas-abiertas"]);
const ALWAYS = ["vision-y-alcance", "glosario", "como-trabajar"];

const BY_AREA = [
    { prefix: "frontend/", notes: ["frontend", "testing-frontend", "stack", "catedra-frontend", "react-oficial"] },
    { prefix: "backend/", notes: ["backend", "testing-backend", "stack", "catedra-backend", "dotnet-oficial"] },
    { prefix: "mobile/", notes: ["mobile", "stack", "catedra-frontend"] },
    { prefix: "frontend/src/api", notes: ["contrato-api"] },
    { prefix: "backend/WebApi", notes: ["contrato-api"] },
    { prefix: "backend/Application/DTOs", notes: ["contrato-api"] }
];

const indexNotes = (dir, index = new Map()) => {
    readdirSync(dir).forEach((name) => {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) {
            if (!SKIPPED_DIRS.has(name)) {
                indexNotes(full, index);
            }
            return;
        }
        if (name.endsWith(".md")) {
            index.set(name.slice(0, -3), full);
        }
    });
    return index;
};

const frontmatterValue = (text, key) => {
    const match = text.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
    return match ? match[1].trim() : "";
};

const listValue = (text, key) => (frontmatterValue(text, key).match(/[^[\]",\s]+(?: [^[\]",]+)?/g) ?? [])
    .map((item) => item.trim())
    .filter((item) => item !== "");

const linksIn = (text) => [...text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)].map((match) => match[1].trim());

const relative = (file) => path.relative(root, file).split(path.sep).join("/");

const chunks = [];
const write = (text) => {
    chunks.push(text);
};
const printNote = (file) => {
    write(`\n<nota ruta="${relative(file)}">\n${readFileSync(file, "utf8").trim()}\n</nota>\n`);
};

const main = () => {
    const id = (process.argv[2] ?? "").toUpperCase();
    if (!TASK_ID.test(id)) {
        process.stdout.write("Uso: node .claude/skills/tarea/contexto.mjs <ID>   (por ejemplo GEN-03)\n");
        process.exit(1);
    }

    const notes = indexNotes(brain);
    const taskFile = notes.get(id);
    if (!taskFile) {
        process.stdout.write(`No existe la tarea ${id} en brain/08-backlog/tareas/.\n`);
        process.exit(1);
    }

    const task = readFileSync(taskFile, "utf8");
    const loaded = [relative(taskFile)];
    write(`# Contexto de ${id}\n`);
    printNote(taskFile);

    const dependencies = listValue(task, "depende_de");
    const blocked = [];
    process.stdout.write("\n## Dependencias\n\n");
    if (dependencies.length === 0) {
        process.stdout.write("- Ninguna.\n");
    }
    dependencies.forEach((dependency) => {
        const file = notes.get(dependency);
        const state = file ? frontmatterValue(readFileSync(file, "utf8"), "estado") : "no existe";
        if (state !== "hecha") {
            blocked.push(dependency);
        }
        process.stdout.write(`- ${dependency}: ${state}\n`);
    });
    if (blocked.length > 0) {
        process.stdout.write(`\n> ATENCIÓN: ${blocked.join(", ")} no está(n) en estado hecha. Avisar antes de seguir (brain/como-trabajar.md).\n`);
    }

    const files = listValue(task, "archivos");
    const byArea = BY_AREA.filter((area) => files.some((file) => file.startsWith(area.prefix))).flatMap((area) => area.notes);
    const related = [];
    const missing = [];
    const wanted = [...new Set([...ALWAYS, ...linksIn(task), ...byArea])];

    wanted.forEach((name) => {
        if (name === id || EPIC_ID.test(name) || LOADED_BY_HOOK.has(name)) {
            return;
        }
        if (TASK_ID.test(name)) {
            if (!dependencies.includes(name)) {
                related.push(name);
            }
            return;
        }
        const file = notes.get(name);
        if (!file) {
            missing.push(name);
            return;
        }
        printNote(file);
        loaded.push(relative(file));
    });

    if (related.length > 0) {
        process.stdout.write("\n## Otras tareas citadas (solo estado)\n\n");
        related.forEach((name) => {
            const file = notes.get(name);
            const state = file ? frontmatterValue(readFileSync(file, "utf8"), "estado") : "no existe";
            process.stdout.write(`- ${name}: ${state}\n`);
        });
    }
    if (missing.length > 0) {
        process.stdout.write(`\n> Aviso: links sin nota en brain/: ${missing.join(", ")}.\n`);
    }

    process.stdout.write("\n## Notas leídas (para el PR)\n\n");
    process.stdout.write(`${loaded.map((file) => `- \`${file}\``).join("\n")}\n`);
    process.stdout.write("- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.\n");

    const out = path.join(tmpdir(), `cinemapi-tarea-${id}.md`);
    writeFileSync(out, chunks.join(""), "utf8");
    process.stdout.write(`\n## Contexto completo\n\nLeé ENTERO este archivo antes de seguir (${chunks.join("").length} caracteres): ${out}\n`);
};

main();

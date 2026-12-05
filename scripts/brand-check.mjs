#!/usr/bin/env node
/**
 * Finds leftover demo content in src/ before a client launch.
 *
 *   npm run brand:check             report only
 *   npm run brand:check -- --strict exit with code 1 if anything is found
 *
 * Put "brand-check:ignore" in a comment on a line to skip it.
 */
import { readFileSync, readdirSync } from "node:fs";
import { extname, join, relative } from "node:path";

const root = process.cwd();
const strict = process.argv.includes("--strict");
const extensions = new Set([".ts", ".tsx", ".css"]);

const groups = [
  { label: "Old brand name (ClearFlow)", pattern: /clearflow/i },
  { label: "Demo city (Austin or Texas)", pattern: /\baustin\b|\btexas\b/i },
  { label: "Sample phone number", pattern: /\(512\) 555|555-0\d{3}|512555/ },
  {
    label: "Demo or sample wording",
    pattern: /\b(demo|demonstration|sample|illustrative|fictional)\b/i,
  },
];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (extensions.has(extname(entry.name))) files.push(full);
  }
  return files;
}

const results = groups.map((g) => ({ ...g, hits: new Map() }));

for (const file of walk(join(root, "src"))) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    if (line.includes("brand-check:ignore")) return;
    for (const group of results) {
      if (group.pattern.test(line)) {
        const key = relative(root, file);
        if (!group.hits.has(key)) group.hits.set(key, []);
        group.hits.get(key).push(index + 1);
      }
    }
  });
}

let total = 0;
for (const group of results) {
  const count = [...group.hits.values()].reduce(
    (n, lines) => n + lines.length,
    0,
  );
  total += count;
  console.log(
    `\n${count === 0 ? "OK " : "FIX"}  ${group.label}: ${count} line(s)`,
  );
  for (const [file, lines] of group.hits) {
    const shown = lines.slice(0, 8).join(", ");
    console.log(
      `     ${file}  (lines ${shown}${lines.length > 8 ? ", ..." : ""})`,
    );
  }
}

console.log(
  `\n${total === 0 ? "Clean. No demo content found." : `${total} line(s) still need a decision.`}\n`,
);

if (strict && total > 0) process.exit(1);

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skillsDir = join(root, "skills");
const write = process.argv.includes("--write");
const HEADING = /^## (?:Shared rules \(every|Rules \(every|通用规则（每条)[^\n]*\n/m;

function block(text) {
  const start = HEADING.exec(text);
  if (!start) return undefined;
  const from = start.index + start[0].length;
  const next = /^## /m.exec(text.slice(from));
  const to = next ? from + next.index : text.length;
  return { from, to, body: text.slice(from, to).trim() };
}

const dirs = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const errors = [];
let checked = 0;

for (const canonicalDir of dirs.filter((dir) => dir.endsWith("-shared-rules"))) {
  const platform = canonicalDir.slice(0, -"-shared-rules".length);
  const canonical = block(readFileSync(join(skillsDir, canonicalDir, "SKILL.md"), "utf8"));
  if (!canonical) {
    errors.push(`skills/${canonicalDir}/SKILL.md has no "Rules (every ...)" section. Restore it; the other ${platform} skills copy it.`);
    continue;
  }
  for (const dir of dirs.filter((name) => name.startsWith(`${platform}-`) && name !== canonicalDir)) {
    const file = join(skillsDir, dir, "SKILL.md");
    const text = readFileSync(file, "utf8");
    const copy = block(text);
    if (!copy) continue;
    checked += 1;
    if (copy.body === canonical.body) continue;
    if (write) {
      const tail = text.slice(copy.to);
      writeFileSync(file, `${text.slice(0, copy.from)}\n${canonical.body}\n${tail ? "\n" : ""}${tail}`);
      continue;
    }
    errors.push(`skills/${dir}/SKILL.md: rules block differs from skills/${canonicalDir}/SKILL.md. Edit the canonical block, then run: node scripts/check-shared-rules.mjs --write`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${checked} copied rules blocks match their canonical skill.`);

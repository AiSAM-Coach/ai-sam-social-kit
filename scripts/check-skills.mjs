import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const skillsDir = join(root, "skills");
const errors = [];

function frontmatter(path) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(readFileSync(path, "utf8"));
  if (!match) return undefined;
  const fields = {};
  let key;
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z-]+):\s*(.*)$/.exec(line);
    if (field) {
      key = field[1];
      fields[key] = /^[>|][-+]?$/.test(field[2]) ? "" : field[2].replace(/^"(.*)"$/, "$1");
    } else if (key) {
      fields[key] = `${fields[key]} ${line.trim()}`.trim();
    }
  }
  return fields;
}

const dirs = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

for (const dir of dirs) {
  const file = `skills/${dir}/SKILL.md`;
  if (!existsSync(join(root, file))) {
    errors.push(`${file} is missing. Add it or delete skills/${dir}.`);
    continue;
  }
  const fields = frontmatter(join(root, file));
  if (!fields) {
    errors.push(`${file} has no YAML frontmatter. Start the file with --- name and description ---.`);
    continue;
  }
  if (fields.name !== dir) {
    errors.push(`${file}: name is "${fields.name ?? ""}". Agent Skills require the directory name, so set \`name: ${dir}\`.`);
  } else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dir) || dir.length > 64) {
    errors.push(`${file}: "${dir}" must be 1-64 chars of a-z, 0-9 and single hyphens. Rename the directory.`);
  }
  const description = fields.description ?? "";
  if (description.length < 1 || description.length > 1024) {
    errors.push(`${file}: description is ${description.length} chars. Keep it between 1 and 1024.`);
  }
}

const readme = readFileSync(join(root, "README.md"), "utf8");
const listed = [...readme.matchAll(/\]\(skills\/([^/)]+)\/SKILL\.md\)/g)].map((match) => match[1]);
for (const dir of dirs.filter((name) => !listed.includes(name))) {
  errors.push(`README.md does not list skills/${dir}. Add a row to the matching platform table.`);
}
for (const name of new Set(listed.filter((entry) => !dirs.includes(entry)))) {
  errors.push(`README.md lists skills/${name}, which does not exist. Remove the row.`);
}
for (const name of new Set(listed.filter((entry, index) => listed.indexOf(entry) !== index))) {
  errors.push(`README.md lists skills/${name} more than once. Keep one row.`);
}
const claimed = /There are \*\*(\d+) skills\*\*/.exec(readme);
if (!claimed || Number(claimed[1]) !== dirs.length) {
  errors.push(`README.md says ${claimed ? claimed[1] : "nothing about"} skills, but skills/ has ${dirs.length}. Set "There are **${dirs.length} skills**".`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s) in skills/ or README.md.`);
  process.exit(1);
}
console.log(`${dirs.length} skills OK.`);

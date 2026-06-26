#!/usr/bin/env bun
import { existsSync, readdirSync, readFileSync, statSync } from "fs"
import { join } from "path"

const repoRoot = join(import.meta.dir, "..")
const skillsDir = join(repoRoot, "skills")
const slugRe = /^[a-z0-9]+(-[a-z0-9]+)*$/
const allowedLegacy = [
  "README.md",
  "docs/install.md",
  "docs/architecture.md",
  "CLAUDE.md",
  "AGENTS.md",
  "scripts/update.sh",
  "scripts/validate-skills.ts",
]

function parseFrontmatter(text: string): Record<string, string> | null {
  if (!text.startsWith("---\n")) return null
  const end = text.indexOf("\n---\n", 4)
  if (end === -1) return null

  const fm = text.slice(4, end)
  const out: Record<string, string> = {}
  const lines = fm.split("\n")

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const match = line.match(/^([a-zA-Z_][a-zA-Z0-9_-]*):\s*(.*)$/)
    if (!match) continue
    const [, key, rest] = match

    if (rest === "|") {
      const buf: string[] = []
      i++
      while (i < lines.length && (lines[i].startsWith("  ") || lines[i] === "")) {
        buf.push(lines[i].startsWith("  ") ? lines[i].slice(2) : "")
        i++
      }
      i--
      out[key] = buf.join("\n").trim()
    } else if (rest !== "") {
      out[key] = rest.trim().replace(/^["']|["']$/g, "")
    }
  }

  return out
}

function walk(dir: string): string[] {
  const entries: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (full.includes("/.git/") || full.includes("/node_modules/")) continue
    if (statSync(full).isDirectory()) entries.push(...walk(full))
    else entries.push(full)
  }
  return entries
}

let errors = 0
function fail(message: string) {
  errors++
  console.error(`error: ${message}`)
}

const skillSlugs = readdirSync(skillsDir)
  .filter((entry) => statSync(join(skillsDir, entry)).isDirectory())
  .sort()

if (skillSlugs.length === 0) fail("no skills found")

for (const slug of skillSlugs) {
  const skillDir = join(skillsDir, slug)
  const skillPath = join(skillDir, "SKILL.md")
  const relativeSkillPath = `skills/${slug}/SKILL.md`

  if (!slugRe.test(slug)) fail(`${slug}: invalid slug`)
  if (!existsSync(skillPath)) {
    fail(`${slug}: missing SKILL.md`)
    continue
  }

  const text = readFileSync(skillPath, "utf8")
  const fm = parseFrontmatter(text)
  if (!fm) {
    fail(`${relativeSkillPath}: missing YAML frontmatter`)
    continue
  }

  if (fm.name !== slug) fail(`${relativeSkillPath}: name does not match directory`)
  if (!fm.description) fail(`${relativeSkillPath}: missing description`)
  if ((fm.description ?? "").length > 1024) {
    fail(`${relativeSkillPath}: description exceeds 1024 chars (${fm.description.length})`)
  }

  for (const required of [
    "Response language",
    "RULE: Response language priority",
    "Data-source policy",
    "Fcontext",
    "command not found: fcontext",
  ]) {
    if (!text.includes(required)) fail(`${relativeSkillPath}: missing ${required}`)
  }

  if (!text.includes(".US") && !text.includes("US")) {
    fail(`${relativeSkillPath}: missing US market boundary`)
  }
}

for (const file of walk(repoRoot)) {
  const rel = file.slice(repoRoot.length + 1)
  if (rel.endsWith(".png")) continue
  const text = readFileSync(file, "utf8")
  const legacyPattern = new RegExp([
    "Long" + "bridge",
    "long" + "bridge",
    "Long" + "port",
    "long" + "port",
    "长" + "桥",
    "長" + "橋",
  ].join("|"))
  if (legacyPattern.test(text) && !allowedLegacy.includes(rel)) {
    fail(`${rel}: unexpected legacy brand reference`)
  }
}

console.log(`Validated ${skillSlugs.length} skills`)
process.exit(errors === 0 ? 0 : 1)

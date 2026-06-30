#!/usr/bin/env bun
import { cpSync, mkdirSync, rmSync, writeFileSync } from "fs"
import { basename, join } from "path"

const repoRoot = join(import.meta.dir, "..")
const pluginRoot = join(repoRoot, "plugins", "fcontext")
const checkOnly = process.argv.includes("--check")

const pluginManifest = {
  name: "fcontext",
  version: "1.0.1",
  description:
    "Agent skills for Financial Context: read-only US stock market data, quotes, charts, options, fundamentals, news, calendars, screeners, and technical-analysis workflows.",
  author: {
    name: "Fcontext",
    url: "https://fcontext.com",
  },
  homepage: "https://github.com/fcontext/skills",
  repository: "https://github.com/fcontext/skills",
  license: "MIT",
  keywords: [
    "Fcontext",
    "financial-context",
    "stocks",
    "quotes",
    "market-data",
    "options",
    "fundamentals",
    "screeners",
    "us-stocks",
  ],
  skills: "./skills/",
  mcpServers: "./.mcp.json",
  interface: {
    displayName: "Fcontext",
    shortDescription: "US stock market-data workflows for Financial Context.",
    longDescription:
      "Fcontext bundles 7 read-only skills for US stock quotes, candlestick charts, market state, options, fundamentals, news, filings, finance calendars, screeners, rankings, anomalies, and technical-analysis workflows. It supports Simplified Chinese, Traditional Chinese, and English.",
    developerName: "Fcontext",
    category: "Finance",
    capabilities: ["Read"],
    websiteURL: "https://fcontext.com",
    defaultPrompt: [
      "What's NVDA's price on Fcontext?",
      "Show me AAPL's last 100 daily candles.",
      "Compare AAPL and MSFT valuation.",
    ],
    brandColor: "#FDBA74",
    composerIcon: "./assets/logo.svg",
    logo: "./assets/logo.svg",
  },
}

function writeJson(path: string, value: unknown) {
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
}

function copyTree(source: string, destination: string) {
  cpSync(source, destination, {
    recursive: true,
    filter: (entry) => basename(entry) !== ".DS_Store",
  })
}

if (checkOnly) {
  const tempRoot = join(repoRoot, ".tmp-plugin-check")
  rmSync(tempRoot, { recursive: true, force: true })
  mkdirSync(join(tempRoot, ".codex-plugin"), { recursive: true })
  mkdirSync(join(tempRoot, "assets"), { recursive: true })
  copyTree(join(repoRoot, "skills"), join(tempRoot, "skills"))
  cpSync(join(repoRoot, ".mcp.json"), join(tempRoot, ".mcp.json"))
  cpSync(join(repoRoot, "assets", "logo.svg"), join(tempRoot, "assets", "logo.svg"))
  writeJson(join(tempRoot, ".codex-plugin", "plugin.json"), pluginManifest)

  const current = Bun.spawnSync(["diff", "-ru", pluginRoot, tempRoot], {
    stdout: "pipe",
    stderr: "pipe",
  })
  rmSync(tempRoot, { recursive: true, force: true })

  if (current.exitCode !== 0) {
    process.stdout.write(current.stdout.toString())
    process.stderr.write(current.stderr.toString())
    console.error("error: plugins/fcontext is out of sync; run scripts/sync-plugin.ts")
    process.exit(1)
  }
  console.log("plugins/fcontext is in sync")
  process.exit(0)
}

rmSync(pluginRoot, { recursive: true, force: true })
mkdirSync(join(pluginRoot, ".codex-plugin"), { recursive: true })
mkdirSync(join(pluginRoot, "assets"), { recursive: true })
copyTree(join(repoRoot, "skills"), join(pluginRoot, "skills"))
cpSync(join(repoRoot, ".mcp.json"), join(pluginRoot, ".mcp.json"))
cpSync(join(repoRoot, "assets", "logo.svg"), join(pluginRoot, "assets", "logo.svg"))
writeJson(join(pluginRoot, ".codex-plugin", "plugin.json"), pluginManifest)

console.log("synced plugins/fcontext")

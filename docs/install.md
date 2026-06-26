# Install Guide

## Prerequisites

Install only the runtime path you plan to use.

### Option A — Fcontext Terminal

Install `fcontext` from the Fcontext Terminal release or package channel used by your team, then create an API key in Fcontext account settings.

Set one credential:

```bash
export FCONTEXT_API_KEY="..."
# or, for approved OAuth clients:
export FCONTEXT_ACCESS_TOKEN="..."
```

Verify:

```bash
fcontext --version
fcontext auth status
fcontext check
```

`FCONTEXT_BASE_URL` can override `https://openapi.fcontext.com` for development.

### Option B — Fcontext MCP

Add the remote MCP endpoint in a client that supports remote MCP servers:

```text
https://mcp.fcontext.com/mcp
```

The MCP server uses OAuth 2.1. Complete the browser authorization flow and approve `market_data` access.

### Scope Reminder

Fcontext Terminal currently exposes read-only US stock market-data endpoints. It accepts `.US` symbols and `US` market filters. It does not expose trading, account, portfolio, watchlist, IPO subscription, or WebSocket subscription features.

---

## Install Skills

### Path A — `npx` / `bun`

```bash
npx skills add aitaport/skills -g
bunx skills add aitaport/skills -g
```

Project-local install:

```bash
npx skills add aitaport/skills
```

Install individual skills:

```bash
npx skills add aitaport/skills -g --skill fcontext-market-data
npx skills add aitaport/skills -g --skill fcontext-fundamentals
```

### Path B — Codex Plugin Marketplace

```bash
codex plugin marketplace add aitaport/skills
codex plugin add fcontext@fcontext-skills
```

Local checkout:

```bash
codex plugin marketplace add .
codex plugin add fcontext@fcontext-skills
```

Restart Codex or open a new thread after reinstalling so it reloads the skills.

### Path C — Claude Code Plugin Marketplace

Remote repo:

```text
/plugin marketplace add aitaport/skills
/plugin install fcontext@fcontext-skills
```

Local checkout:

```text
/plugin marketplace add <path-to-this-repo>
/plugin install fcontext@fcontext-skills
```

Verify with:

```text
/plugin list
```

### Path D — Manual Symlink

```bash
git clone https://github.com/aitaport/skills.git
cd skills
mkdir -p ~/.claude/skills

for d in "$PWD"/skills/*; do
  ln -sfn "$d" "$HOME/.claude/skills/$(basename "$d")"
done
```

For other Agent-Skills-compatible products, use the relevant skill directory, for example `~/.agents/skills`, `~/.gemini/skills`, or `~/.opencode/skills`.

---

## Verify

### CLI Smoke Tests

With `FCONTEXT_API_KEY` or `FCONTEXT_ACCESS_TOKEN` set:

```bash
fcontext quote NVDA.US --format json
fcontext kline NVDA.US --period day --count 5 --format json
fcontext company NVDA.US --format json
fcontext screener indicators --format json
```

Schema checks do not require credentials:

```bash
fcontext quote --schema
fcontext kline --schema
```

### End-To-End Agent Prompts

Open a new session and try:

| Prompt | Expected skill |
|---|---|
| *"NVDA 现在多少钱"* | `fcontext-market-data` |
| *"Show me AAPL's last 100 daily candles"* | `fcontext-market-data` |
| *"NVDA option chain next month"* | `fcontext-derivatives` |
| *"Compare AAPL and MSFT valuation"* | `fcontext-fundamentals` |
| *"TSLA 最近新闻"* | `fcontext-content` |
| *"筛选 PE 10-50 且 ROE 大于 5 的美股"* | `fcontext-screeners` |
| *"AAPL 技术分析"* | `fcontext-technical` |

Each reply should identify Fcontext / Financial Context as the data source.

---

## Update Or Reinstall

Because this repository was renamed from a Longbridge skill family to Fcontext, stale `longbridge*` skills can compete with new `fcontext*` triggers. Use the reinstall script when upgrading across the rename:

```bash
scripts/update.sh --dry-run
scripts/update.sh
```

The script removes old `longbridge`, `longbridge-*`, `fcontext`, and `fcontext-*` entries from detected agent skill directories before installing the current skills.

Remote mode:

```bash
curl -fsSL https://raw.githubusercontent.com/aitaport/skills/main/scripts/update.sh | bash
curl -fsSL https://raw.githubusercontent.com/aitaport/skills/main/scripts/update.sh | bash -s -- --dry-run
```

Environment variables for remote mode:

| Variable | Default |
|---|---|
| `FCONTEXT_SKILLS_REPO` | `aitaport/skills` |
| `FCONTEXT_SKILLS_REF` | `main` |

---

## Uninstall

For `npx` global installs:

```bash
npx skills list -g
npx skills remove -g fcontext fcontext-market-data fcontext-derivatives fcontext-fundamentals fcontext-content fcontext-screeners fcontext-technical
```

For manual or fallback removal:

```bash
rm -rf ~/.claude/skills/fcontext ~/.claude/skills/fcontext-* ~/.claude/skills/longbridge ~/.claude/skills/longbridge-*
```

Revoke local CLI credentials by deleting the environment variable or rotating the API key in Fcontext account settings. Reconnect or remove the MCP server from your MCP client to revoke OAuth access.

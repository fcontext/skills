# Fcontext Skills

Make your AI assistant fluent in [Financial Context](https://fcontext.com) market data — ask about US stock prices, charts, fundamentals, news, options, calendars, and screeners in English, 简体中文, or 繁體中文, and get answers backed by Fcontext data.

This repository contains 7 Agent Skills for the Fcontext CLI, HTTP OpenAPI, and remote MCP server. The current Fcontext Terminal scope is read-only US stock market data: `.US` symbols and the `US` market only.

---

## Install

Pick whichever fits your workflow:

```bash
# npx — global install
npx skills add fcontext/skills -g

# bun
bunx skills add fcontext/skills -g

# Codex plugin marketplace
codex plugin marketplace add fcontext/skills
codex plugin add fcontext@fcontext-skills

# Claude Code plugin marketplace
/plugin marketplace add fcontext/skills
/plugin install fcontext@fcontext-skills
```

During local development from this checkout:

```bash
codex plugin marketplace add .
codex plugin add fcontext@fcontext-skills
```

See the full guide in [docs/install.md](./docs/install.md).

---

## Runtime Setup

Use either the local CLI or the remote MCP server.

### Fcontext Terminal

Create an API key in Fcontext account settings, then set:

```bash
export FCONTEXT_API_KEY="..."
fcontext auth status
fcontext check
```

Every command supports JSON output. The CLI can also print command schemas without credentials:

```bash
fcontext quote AAPL.US MSFT.US --format json
fcontext kline AAPL.US --period day --count 100 --format json
fcontext option chain AAPL.US --format json
fcontext screener filter pettm:10:50 roe:5: --market US --format json
fcontext quote --schema
```

### Fcontext MCP

Connect a remote MCP server:

```text
https://mcp.fcontext.com/mcp
```

The MCP server uses OAuth 2.1. Complete the sign-in flow when your client prompts you, then enable it for chats that need market data.

---

## What You Can Ask

- *"NVDA 现在多少钱"* / *"What's NVDA's price?"* / *"AAPL.US 報價"*
- *"Show me MSFT's last 100 daily candles"*
- *"AAPL 期权链下个月到期的合约"* / *"NVDA option volume"*
- *"TSLA 最近有什么新闻"* / *"Tesla filings this week"*
- *"AAPL 估值和 MSFT 比怎么样"* / *"Compare AAPL and MSFT fundamentals"*
- *"筛选 PE 10-50 且 ROE 大于 5 的美股"* / *"Find US stocks with PE 10-50 and ROE above 5"*
- *"SPY 成分以外不支持吗？"* — the skill will explain the current Fcontext boundary instead of inventing unsupported data.

The right skill is selected automatically based on your question, in the language you used.

---

## What's Inside

| Group | Skills |
|---|---|
| **Foundation** | [`fcontext`](./skills/fcontext) — Fcontext CLI / HTTP OpenAPI / MCP setup and capability routing |
| **Market Data** | [`fcontext-market-data`](./skills/fcontext-market-data) — quotes, K-line/candlesticks, intraday, depth, trades, market status, trading calendars |
| **Derivatives** | [`fcontext-derivatives`](./skills/fcontext-derivatives) — US options quotes, chains, expirations, strikes, IV/Greeks when available, option volume |
| **Fundamentals** | [`fcontext-fundamentals`](./skills/fcontext-fundamentals) — company profile, valuation, consensus, EPS forecasts, ratings, dividends, shareholders, insider trades |
| **Content** | [`fcontext-content`](./skills/fcontext-content) — news, filings, topics, finance calendars |
| **Screeners** | [`fcontext-screeners`](./skills/fcontext-screeners) — screeners, strategy runs, indicator filters, top movers, anomalies, rankings |
| **Technical Analysis** | [`fcontext-technical`](./skills/fcontext-technical) — chart workflows using Fcontext OHLCV data: trend, moving averages, RSI/MACD-style summaries, support/resistance |

---

## Scope

Supported by Fcontext Terminal today:

- Read-only market data
- `.US` symbols and `US` market filters
- Quotes, candles, market state, options, company/fundamental data, news/events, screeners

Not supported by Fcontext Terminal today:

- Trading, order placement, brokerage account balances, positions, P&L, margin, deposits, withdrawals, statements
- Watchlists, sharelists, price alerts, DCA, IPO subscriptions, or account administration
- WebSocket subscription management
- Non-US markets through Terminal, HK warrants, broker queues, or broker-specific trading endpoints

---

## Updating And Reinstalling

After a brand rename or skill consolidation, use the reinstall script so stale `longbridge*` and older `fcontext*` skills do not compete for triggers:

```bash
scripts/update.sh --dry-run
scripts/update.sh
```

The remote one-liner will use `FCONTEXT_SKILLS_REPO` and `FCONTEXT_SKILLS_REF` if set.

---

## For Developers

- [AGENTS.md](./AGENTS.md) and [CLAUDE.md](./CLAUDE.md) — repo conventions
- [docs/architecture.md](./docs/architecture.md) — skill routing, language, CLI/MCP fallback, and Fcontext scope
- [docs/install.md](./docs/install.md) — install paths, verification, troubleshooting

This repo is a Codex and Claude Code plugin marketplace. The installable plugin root is `plugins/fcontext`:

- [`plugins/fcontext/.codex-plugin/plugin.json`](./plugins/fcontext/.codex-plugin/plugin.json) points Codex at the plugin-local `./skills/` mirror.
- [`.claude-plugin/marketplace.json`](./.claude-plugin/marketplace.json) declares the Claude Code marketplace entry.
- [`.agents/plugins/marketplace.json`](./.agents/plugins/marketplace.json) exposes the repo-local marketplace as `fcontext-skills`.

License: [MIT](./LICENSE).

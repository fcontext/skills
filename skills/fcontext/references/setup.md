# Fcontext Setup

Use this reference for installation, authentication, MCP setup, and direct HTTP fallback.

## CLI authentication

Fcontext Terminal accepts either:

```bash
export FCONTEXT_API_KEY="..."
export FCONTEXT_ACCESS_TOKEN="..."
```

Use `FCONTEXT_API_KEY` for server-to-server API-key access. Use `FCONTEXT_ACCESS_TOKEN` only for approved OAuth clients. `FCONTEXT_BASE_URL` may override `https://openapi.fcontext.com` for development.

Run diagnostics before live requests:

```bash
fcontext auth status
fcontext check
```

## CLI discovery

Always discover current commands and flags at runtime:

```bash
fcontext --help
fcontext <command> --help
fcontext <command> --schema
```

Use JSON output for agent-readable results whenever the command supports it:

```bash
fcontext <command> ... --format json
```

## MCP setup

Remote MCP endpoint:

```text
https://mcp.fcontext.com/mcp
```

The MCP server uses OAuth 2.1. The first connection should open an authorization flow for the user's Fcontext account. Tokens must include `market_data`.

When using MCP, inspect the available tool list at runtime and choose the tool matching the needed capability. Do not hard-code MCP tool names in user-facing guidance.

## HTTP API fallback

Direct HTTP endpoint root:

```text
https://openapi.fcontext.com/api/market-data
```

Use the `x-api-key` header with `FCONTEXT_API_KEY`, or `Authorization: Bearer ...` for OAuth bearer tokens.

Example shape:

```bash
curl "https://openapi.fcontext.com/api/market-data/quote?symbols=AAPL.US" \
  -H "x-api-key: YOUR_FCONTEXT_API_KEY"
```

## Authentication errors

| Status | Meaning |
|---|---|
| `401` | Missing, expired, or invalid credential |
| `402` | Paid plan or remaining request allowance required |
| `403` | Credential valid but missing market-data access |

## Security

Never ask the user to paste API keys into chat. Ask them to set environment variables or configure their agent's secret manager.

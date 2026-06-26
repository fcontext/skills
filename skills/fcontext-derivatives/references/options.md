# Options Workflow

## Common tasks

| User asks for | Fetch |
|---|---|
| Quote for one contract | Option quote |
| Full chain | Option chain for underlying |
| Specific expiration | Option chain filtered by expiration date |
| Most active options | Option volume |
| Option volume trend | Daily option-volume history |

## Output shape

For an option chain:

1. Underlying symbol and current underlying price if fetched
2. Expiration date(s)
3. Calls and puts separated
4. Strike, bid, ask, last, volume, open interest, IV, and Greeks when present
5. Most liquid contracts by volume/open interest
6. Source: fcontext

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 标的 | 標的 | Underlying |
| 到期日 | 到期日 | Expiration |
| 行权价 | 行權價 | Strike |
| 认购 | 認購 | Call |
| 认沽 | 認沽 | Put |
| 买价 | 買價 | Bid |
| 卖价 | 賣價 | Ask |
| 最新价 | 最新價 | Last |
| 成交量 | 成交量 | Volume |
| 未平仓量 | 未平倉量 | Open interest |
| 隐含波动率 | 隱含波動率 | Implied volatility |

## Guardrails

- Do not invent IV, Greeks, open interest, or volume when absent.
- Do not recommend opening, closing, or rolling positions.
- Avoid payoff calculations unless the user asks and provides position details.

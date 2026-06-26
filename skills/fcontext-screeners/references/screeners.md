# Screener Workflow

## Task routing

| User asks for | Data to fetch |
|---|---|
| Available screeners | Strategy list |
| Details for a strategy | Strategy detail |
| Run a strategy | Strategy run |
| "Find stocks with PE 10-50 and ROE > 5" | Indicator metadata, then custom screener search |
| Hot stocks, gainers, losers | Top movers or rank |
| Unusual moves | Anomaly scan |
| Market heat | Market temperature |
| Tradable universe | Security list |

## Output shape

For ranked lists:

1. Criteria and market (`US`)
2. Result count
3. Table: rank, symbol, name if present, price/change if present, key metrics
4. Data timestamp if present
5. Source: fcontext

For custom filters:

1. Echo filter conditions in plain language
2. State any indicator metadata assumptions
3. Return top results
4. Mention empty results as a valid outcome

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 筛选条件 | 篩選條件 | Filter criteria |
| 策略 | 策略 | Strategy |
| 排名 | 排名 | Rank |
| 异动 | 異動 | Anomaly |
| 涨幅榜 | 漲幅榜 | Gainers |
| 跌幅榜 | 跌幅榜 | Losers |
| 热度 | 熱度 | Popularity |
| 指标 | 指標 | Indicator |

## Guardrails

- Do not imply screened names are recommendations.
- Explain that filters are data retrieval criteria, not a complete investment process.
- Keep output short unless the user asks for a full screen report.

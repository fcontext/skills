# Company And Fundamentals Workflow

## Module routing

| User asks for | Data to fetch |
|---|---|
| What does this company do? | Company overview |
| Is valuation high or low? | Valuation, valuation history, quote, peer comparison |
| Compare companies | Fundamental comparison / valuation comparison |
| Analyst view | Consensus, EPS forecasts, institution ratings |
| Dividends | Dividend data |
| Operating metrics | Operating data |
| Ownership | Shareholder data |
| Insider buying/selling | Insider trades |

## Output shape

For a fundamental snapshot:

1. Company and ticker
2. Business description / exchange / sector if available
3. Current valuation metrics
4. Growth/operating metrics returned by Fcontext
5. Consensus and rating summary if requested/available
6. Ownership or insider activity if requested/available
7. Source: Fcontext

For a comparison:

1. Use a table with identical fields across symbols
2. Mark unavailable values as `N/A`
3. Explain which metric is most relevant to the user's question

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 公司 | 公司 | Company |
| 行业 | 行業 | Industry |
| 市值 | 市值 | Market cap |
| 市盈率 | 市盈率 | PE ratio |
| 市净率 | 市淨率 | PB ratio |
| 市销率 | 市銷率 | PS ratio |
| 股息率 | 股息率 | Dividend yield |
| 一致预期 | 一致預期 | Consensus |
| 目标价 | 目標價 | Target price |
| 每股收益预测 | 每股收益預測 | EPS forecast |
| 机构评级 | 機構評級 | Institution rating |
| 股东 | 股東 | Shareholder |
| 内部人交易 | 內部人交易 | Insider trade |

## Guardrails

- Do not compute a target price unless the user asks for a model and supplies assumptions.
- Do not treat analyst consensus as advice.
- Preserve the period/date of valuation or forecast data.

# Market Data Workflow

## Task routing

| User asks for | Data to fetch |
|---|---|
| Current price, change, volume, market cap | Realtime quote; add static info only if name/exchange/lot/currency is needed |
| Symbol reference, exchange, lot size, tradability | Static instrument data |
| Recent chart, trend, return, volatility | Historical candlesticks with an appropriate period and count/date range |
| Intraday move | Intraday series; include session filter when the user asks for pre/post-market |
| Order book or liquidity | Depth / order book data |
| Tape, latest prints, large trades | Recent trades |
| PE/PB/market cap style quote metrics | Calculated quote indexes |
| Capital flow | Capital-flow endpoint if exposed for the symbol |
| Is market open? | Market status / trading session |
| Holiday or trading calendar | Trading days |
| Movers and broad market heat | Top movers, anomaly, rank, or market temperature |

## Output shape

For simple quote answers:

1. Company/symbol
2. Last price and currency
3. Change and percent change
4. Volume/turnover if available
5. Timestamp/session
6. Source: Fcontext

For chart/trend answers:

1. Date range and period
2. Start/end price and total return
3. High/low and drawdown if easy to compute from returned candles
4. Volume pattern
5. One concise interpretation grounded in the data

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 最新价 | 最新價 | Last price |
| 涨跌额 | 漲跌額 | Change |
| 涨跌幅 | 漲跌幅 | Percent change |
| 成交量 | 成交量 | Volume |
| 成交额 | 成交額 | Turnover |
| 市值 | 市值 | Market cap |
| 开盘价 | 開盤價 | Open |
| 最高价 | 最高價 | High |
| 最低价 | 最低價 | Low |
| 收盘价 | 收盤價 | Close |
| 时间戳 | 時間戳 | Timestamp |

## Constraints

- Use `.US` symbols only.
- Preserve adjustment mode for candlesticks when present.
- Do not infer missing fields from other sources unless you label that source clearly.
- Do not provide trading instructions.

# Fcontext Capabilities

Use this reference to keep answers aligned with Fcontext's current product boundary.

## Supported data

Fcontext Terminal is a thin client for read-only Financial Context market-data endpoints. It currently centers on US stock data:

- Quotes and static instrument data
- Market depth, trades, intraday series, and historical candlesticks
- Calculated quote indexes and capital-flow style analytics when exposed by the API
- Market status, market temperature, trading sessions, trading days, security lists, top movers, anomalies, and rankings
- US options quote, chain, and volume data
- News, filings, topics, and finance calendars
- Company overview, shareholder data, insider trades, valuation comparison
- Valuation, valuation history, consensus, EPS forecasts, institution ratings, dividends, and operating data
- Screeners, strategy lists, strategy runs, custom indicator filters, and indicator metadata

## Symbol and market rules

- Normalize bare US tickers to `.US` when the user context is clearly US-listed equity.
- Use only `.US` symbols and `US` market filters with Fcontext Terminal.
- If the user asks for HK, A-share, Singapore, crypto, forex, funds, warrants, or broker-only datasets, explain the unsupported boundary.

## Unsupported capabilities

Do not claim Fcontext Terminal supports:

- Brokerage account login beyond Fcontext API/MCP authentication
- Trading or order placement
- Portfolio, positions, P&L, margin, buying power, statements, deposits, withdrawals, or bank cards
- Watchlists, sharelists, price alerts, DCA, IPO subscriptions, or account administration
- WebSocket subscription management
- HK warrants, broker queues, or non-US market filters

## Response rules

- Mention Fcontext / Financial Context as the data source.
- Preserve response timestamps, trading session labels, period ranges, and adjustment modes when present.
- If a data field is missing, say it is unavailable from the returned payload rather than estimating.
- For investment-related output, present data and analysis; do not instruct the user to buy or sell.

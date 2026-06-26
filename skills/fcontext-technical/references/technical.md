# Technical Analysis Workflow

## Data requirements

Fetch OHLCV candlestick data before any indicator or pattern analysis. For daily analysis, 100-250 bars usually covers moving averages and RSI. For intraday analysis, choose the period/count requested by the user.

## Simple calculations

- Return: `(last_close / first_close - 1)`.
- Moving average: arithmetic mean over the selected close window.
- Volume average: arithmetic mean over volume window.
- Breakout: latest close above a recent high or below a recent low, with volume confirmation when available.
- Support/resistance: recent swing lows/highs or repeated price reaction levels.
- RSI: use standard average gain/loss over the chosen lookback when enough bars are available; otherwise describe momentum without RSI.

## Output shape

1. Symbol, period, lookback, and candle count
2. Trend: price vs moving averages and higher highs/lows
3. Momentum: RSI/MACD-style summary if computed
4. Volume: recent volume vs average
5. Levels: support/resistance or breakout level
6. Caveat: data-only technical context, not trading advice
7. Source: fcontext

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 趋势 | 趨勢 | Trend |
| 动量 | 動量 | Momentum |
| 均线 | 均線 | Moving average |
| 支撑位 | 支撐位 | Support |
| 压力位 | 壓力位 | Resistance |
| 突破 | 突破 | Breakout |
| 成交量确认 | 成交量確認 | Volume confirmation |
| 样本长度 | 樣本長度 | Sample length |

## Guardrails

- Do not overstate precision from short samples.
- Do not fabricate indicator values; show "not enough data" when needed.
- Do not say a signal guarantees future price movement.

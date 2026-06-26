# News And Events Workflow

## Task routing

| User asks for | Data to fetch |
|---|---|
| Latest stock news | News for the symbol |
| Company announcements or regulatory docs | Filings for the symbol |
| Discussion or market topics | Topics for the symbol |
| Upcoming earnings | Finance calendar filtered to report events |
| Dividend dates | Finance calendar filtered to dividend events |
| Week/month market events | Finance calendar with start/end date range |

## Output shape

For news:

1. Symbol and query scope
2. 3-7 items sorted newest first
3. Title, publisher/source if present, timestamp, and one-line relevance
4. Source: fcontext

For calendar:

1. Date range
2. Event table: date, symbol, company, event category, details if present
3. Source: fcontext

## Field wording

| 简体 | 繁體 | English |
|---|---|---|
| 新闻 | 新聞 | News |
| 公告 | 公告 | Filing |
| 话题 | 話題 | Topic |
| 财务日历 | 財務日曆 | Finance calendar |
| 财报 | 財報 | Earnings report |
| 分红 | 分紅 | Dividend |
| 发布时间 | 發布時間 | Published time |
| 来源 | 來源 | Source |

## WebSearch fallback

Use WebSearch only when:

- The user explicitly asks for public web context.
- fcontext returns no relevant content and the user needs a timely public fact.

Label such content as `WebSearch`, separate from fcontext data.

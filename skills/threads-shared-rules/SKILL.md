---
name: Threads shared rules
description: >-
  Shared safety rules and sourced platform notes for every Threads draft skill:
  drafts only, fact-check, AI and paid-partnership disclosure, no login or
  scraping. Load before writing Threads posts, replies or plans.
---
# Threads shared rules

Load this with the other `threads-*` draft skills. It does not write anything on its own.

## Rules (every Threads draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use Meta's AI label where required. Branded, gifted or affiliate content: Meta's Paid partnership label where Threads offers it (recheck; otherwise a plain #ad or paid-partnership line), plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `threads-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

## Platform notes (recheck live before relying on one)

| Note | Source | Status |
| --- | --- | --- |
| A text post holds up to 500 characters; emoji may count as more than one through the API | [Meta for Developers: Threads API](https://developers.facebook.com/docs/threads), via secondary reports read 1 Dec 2026 | Recheck |
| A text attachment of up to 10,000 characters can be added to a text-only post (announced Sep 2025) | Meta newsroom and Threads API docs, via secondary reports | Recheck |
| One topic tag per post, up to 50 characters | Threads Help Center and API docs, via secondary reports | Recheck |
| Up to 5 links per post (API); text edits allowed for about 15 minutes after posting | Secondary reports citing Meta docs | UNVERIFIED this turn |
| AI label and paid partnership label follow Meta's rules | `DISCLOSURE.md` (Instagram/Meta section) | Recheck for Threads |

Engagement "rules" (reply within an hour, post 3× a day) are heuristics. Say so.

Written for this pack. Other public Threads packs (for example `sergebulaev/threads-skills`, MIT; `blacktwist/social-media-skills`, MIT) were reviewed for scope only; no text copied. Not affiliated with Meta or Threads.

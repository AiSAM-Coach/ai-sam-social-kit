---
name: X shared rules
description: >-
  Shared safety rules and platform notes for the new X draft skills, and how
  they chain with the existing x-real-voice-editor, x-growth-from-ranking-code,
  x-post-results-review and x-article-opportunity-review skills.
---
# X shared rules

Load this with `x-thread-builder`, `x-profile-audit` and `x-weekly-plan`. It does not write anything on its own.

## How the X skills fit together

- Plan the week: `x-weekly-plan`.
- Pick reply or Article topics: `x-article-opportunity-review`.
- Draft threads: `x-thread-builder`. Edit every post, reply or thread: `x-real-voice-editor`.
- Any reach or algorithm advice: ground it in `x-growth-from-ranking-code` first.
- After posting: `x-post-results-review`. Account health: `x-profile-audit`.

## Rules (every X draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use a plain-words AI note (X's own AI-label rules are UNVERIFIED; recheck help.x.com). Branded, gifted or affiliate content: X's Paid Partnership label (secondary source only; recheck), plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `x-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

## Platform notes (recheck live before relying on one)

| Note | Source | Status |
| --- | --- | --- |
| Paid Partnership label for creator posts added Mar 2026 | TechCrunch, 2 Mar 2026, summarised in this pack's `DISCLOSURE.md` | Secondary only; recheck help.x.com |
| 280 characters for a standard post; longer posts depend on the account's subscription | X Help, not read this turn | UNVERIFIED |
| Number of images per post (a Nov 2026 post claimed the cap rose from 4 to 20) | Unofficial X post only | UNVERIFIED |
| AI or synthetic media labelling rules | help.x.com returned 403 to earlier checks | UNVERIFIED |

Written for this pack to fill gaps next to our existing X skills. `Jakeschincariol/x-agent-skill` (MIT) and `sergebulaev/x-skills` (MIT) were reviewed for scope only; no text copied. Not affiliated with X Corp.

---
name: facebook-page-audit
description: >-
  Audit a Facebook Page from what the owner pastes or exports (Page info, recent
  posts, Meta Business Suite insights): profile, content mix, and next
  experiments. Read-only; no login or scraping.
---
# Facebook Page audit

## Inputs (owner provides)

Screenshots or exports from Meta Business Suite insights (reach, engagement, followers, top posts), the Page's About section, and the last 10–20 posts. The public Page may be read normally. Do not log in or scrape.

## Check

1. **Profile:** name, category, profile and cover image, intro, contact details, hours, website, call-to-action button. Is it clear in 5 seconds what the Page offers and where?
2. **Content mix:** share of posts by type (photo, Reel, link, text, live) and by job (useful, conversation, update, promo). Too much promo?
3. **What works:** compare top and bottom posts in the owner's own data. Name the pattern with evidence.
4. **Response:** are comments and messages answered? How fast (only if the data shows it)?
5. **Trust:** disclosure on sponsored or AI posts, consistent facts with the website, no stale offers.

Write "not provided" for any missing metric. Never guess.

## Output

A one-page audit: 3 strengths, 3 problems with evidence, and 3 experiments for the next 4 weeks with the metric to watch. Use `facebook-page-post` and `facebook-reel` for the fixes.

## Rules (every Facebook draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use Meta's AI label ("AI info") where required. Branded, gifted or affiliate content: Meta's Paid partnership / branded content tool, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `facebook-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

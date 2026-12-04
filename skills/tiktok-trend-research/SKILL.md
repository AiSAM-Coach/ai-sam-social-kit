---
name: TikTok trend research
description: >-
  Turn trends the owner sees, pastes or opens on public pages into on-brand
  TikTok ideas with fit and risk checks. Research only; no scraping or login.
---
# TikTok trend research

## Allowed sources

- Videos, sounds and hashtags the owner pastes or screen-records.
- Public pages opened normally, such as TikTok Creative Center trend pages, without logging in or bulk downloading.
- The owner's own analytics exports.

No scrapers, no Apify or similar actors, no cookies, no automated account browsing.

## For each trend

1. **What it is:** the format (sound, template, joke structure, challenge) in one line, with the source link the owner gave.
2. **Why it works:** the mechanic (surprise, relatability, a reveal, a duet prompt).
3. **Brand fit:** score 1–5. Does it fit the brand's voice and audience, or would it look forced?
4. **Risk check:** sound licensing for business accounts, real people or minors in the template, sensitive topics, claims it pushes you to make.
5. **Our version:** a one-line idea plus a hook, tied to something true about the brand.
6. **Shelf life:** say if it is likely fading. Dates seen are evidence; "trending now" without a date is not.

## Output

A table of up to 5 trends: format, fit score, risk, our version, and the date seen. Pass picked ideas to `tiktok-hook-and-script`.

## Rules (every TikTok draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use TikTok's "AI-generated content" setting. Branded, gifted or affiliate content: TikTok's content disclosure (branded content / your brand) setting, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `tiktok-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

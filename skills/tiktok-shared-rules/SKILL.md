---
name: tiktok-shared-rules
description: >-
  Shared safety rules and sourced platform notes for every TikTok draft skill:
  drafts only, fact-check, AI-generated content and branded content disclosure,
  no login or scraping. Load before writing TikTok copy or plans.
---
# TikTok shared rules

Load this with the other `tiktok-*` draft skills. It does not write anything on its own.

## Rules (every TikTok draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use TikTok's "AI-generated content" setting. Branded, gifted or affiliate content: TikTok's content disclosure (branded content / your brand) setting, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `tiktok-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

## Platform notes (recheck live before relying on one)

| Note | Source | Status |
| --- | --- | --- |
| Creators must label AI-generated content that contains realistic images, audio or video; the "AI-generated content" setting sits under More options before posting; TikTok may auto-label content with C2PA Content Credentials | [TikTok Support: AI-generated content](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content) (read via a Web Archive copy dated 27 Jun 2026) and TikTok Community Guidelines | Recheck the live page |
| Small edits (colour, crop, reframe) and clearly stylised art need no label | Secondary reports of TikTok Community Guidelines | UNVERIFIED this turn |
| Paid, gifted or own-brand promotion uses the content disclosure setting (branded content / your brand) | TikTok Help, not read this turn | UNVERIFIED; recheck |
| Caption length cap and video length options | Varies by account and app version | UNVERIFIED; check the composer |

"Post at 7 pm", "use 3–5 hashtags" and similar are heuristics, not TikTok rules. Say so.

Written for this pack. Other public TikTok packs (for example `sergebulaev/tiktok-skills`, MIT) were reviewed for scope only; no text copied. Not affiliated with TikTok or ByteDance.

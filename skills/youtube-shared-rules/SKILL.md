---
name: youtube-shared-rules
description: >-
  Shared safety rules and sourced platform facts for every YouTube draft skill
  (long-form and Shorts): drafts only, fact-check, AI and paid-promotion
  disclosure, no login or scraping. Load before writing YouTube copy or plans.
---
# YouTube shared rules

Load this with the other `youtube-*` draft skills. It does not write anything on its own.

## Rules (every YouTube draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use YouTube Studio's "AI use" (altered or synthetic content) setting. Branded, gifted or affiliate content: the "Paid promotion" box in video details, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `youtube-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

## Platform facts (recheck live before relying on one)

| Fact | Source | Status |
| --- | --- | --- |
| Chapters: first timestamp `00:00`, at least 3 timestamps in ascending order, each chapter at least 10 seconds | [YouTube Help: Video chapters](https://support.google.com/youtube/answer/9884579) | Read 1 Dec 2026 |
| Realistic AI-generated or meaningfully altered content must be disclosed with the "AI use" setting in YouTube Studio; AI help with scripts, titles, thumbnails or captions does not need it | [YouTube Help: Disclosing use of GenAI content](https://support.google.com/youtube/answer/14328491) | Read 1 Dec 2026 |
| Sponsorships, endorsements and other commercial relationships need the "Paid promotion" box in video details | [YouTube Help: Branded content disclosure](https://support.google.com/youtube/answer/154235) | Read 1 Dec 2026 |
| Shorts: square or vertical, up to 3 minutes (uploads on or after 15 Oct 2024); a Short over 1 minute with an active Content ID claim is blocked | YouTube Help "three-minute Shorts" (answer 15424877), seen via secondary reports | UNVERIFIED this turn |
| Title up to 100 characters, description up to 5,000 | YouTube Help, via secondary reports | UNVERIFIED this turn |

Everything else (CTR "benchmarks", best upload times, ideal lengths) is a heuristic, not a YouTube rule. Say so when you use one.

Some ideas in the `youtube-*` skills are adapted from [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), commit `a2feb2104981a375ffd4f87ee04f4f5344ac43c6`. Independently rewritten; no scripts copied. Not affiliated with YouTube or Google.

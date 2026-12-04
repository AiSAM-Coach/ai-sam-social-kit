---
name: YouTube channel audit
description: >-
  Audit a YouTube channel from what the owner pastes or exports (Studio
  analytics, video list, channel page): packaging, retention, topics, and the
  next 3 experiments. Read-only; no login or scraping.
---
# YouTube channel audit

## Inputs (owner provides)

A YouTube Studio export or screenshots (views, impressions, click-through rate, average view duration, retention graphs), the last 10–20 video titles, and the channel's goal. Do not log in to Studio or scrape the channel. Public channel pages may be read normally.

## Steps

1. **Goal check.** What should the channel do (leads, sales, authority, ad revenue)? Judge everything against that.
2. **Packaging.** Group videos by click-through rate in the owner's own data. What do the top and bottom titles and thumbnails have in common?
3. **Retention.** Where do viewers drop in the first 30 seconds? Name the likely cause per video (slow intro, promise mismatch, no on-screen change).
4. **Topics.** Which topics earn the watch time? Which are one-offs?
5. **Shorts vs long-form.** Do Shorts bring subscribers who watch long videos? Say "unknown" if the data does not show it.
6. **Hygiene.** Descriptions, chapters, playlists, channel trailer, About links, disclosure settings on sponsored or AI videos.

Never fill a missing metric with a guess. Write "not provided".

## Output

A one-page audit: 3 strengths, 3 problems with evidence, and 3 experiments for the next 4 weeks, each with the metric to watch. Use `youtube-package` and `youtube-script` for the fixes.

## Rules (every YouTube draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use YouTube Studio's "AI use" (altered or synthetic content) setting. Branded, gifted or affiliate content: the "Paid promotion" box in video details, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `youtube-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

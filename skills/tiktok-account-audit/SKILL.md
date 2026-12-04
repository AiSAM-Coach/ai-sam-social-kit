---
name: TikTok account audit
description: >-
  Audit a TikTok account from what the owner pastes or exports (profile, recent
  videos, TikTok Studio analytics): profile, hooks, retention, and next
  experiments. Read-only; no login or scraping.
---
# TikTok account audit

## Inputs (owner provides)

Profile screenshot (name, bio, link, pinned videos), the last 10–20 videos with views, average watch time, finish rate and follows if available (TikTok Studio or the app's analytics), and the account's goal.

## Check

1. **Profile:** in 3 seconds, can a visitor tell who this is for and why follow? Is the bio link working and relevant? Do the pinned videos show the best of the account?
2. **Hooks:** sort videos by average watch time or finish rate. What do the top 3 openings do that the bottom 3 do not?
3. **Topics:** which topics repeat in the top videos? Is there a series worth continuing?
4. **Consistency:** posting rhythm in the data provided (no fixed "rule").
5. **Comments:** recurring questions that should become videos.
6. **Trust:** AI labels on realistic AI content, disclosure on paid posts, claims that need sources.

Write "not provided" for any missing number. Never estimate followers' demographics without data.

## Output

A one-page audit: 3 strengths, 3 problems with evidence, and 3 experiments for the next 4 weeks with the metric to watch. Use `tiktok-hook-and-script` and `tiktok-caption` for the fixes.

## Rules (every TikTok draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use TikTok's "AI-generated content" setting. Branded, gifted or affiliate content: TikTok's content disclosure (branded content / your brand) setting, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `tiktok-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

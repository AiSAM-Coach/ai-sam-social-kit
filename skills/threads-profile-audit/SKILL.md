---
name: Threads profile audit
description: >-
  Audit a Threads profile and recent posts from what the owner pastes or the
  public profile: bio, links, post patterns, reply habits and next experiments.
  Read-only; no login or scraping.
---
# Threads profile audit

## Inputs

Profile screenshot (name, bio, link, profile topics if shown), the last 15–30 posts with likes, replies and reposts if available, and Threads insights the owner shares. A public profile may be read normally; no bulk scraping.

## Check

1. **Bio:** who the owner is, who it's for, and why follow, in plain words. Is the link working and relevant?
2. **Post types:** count takes, questions, useful posts, stories, promos. Too much broadcast?
3. **What works:** top vs bottom posts by replies in the owner's own data. Name the pattern with evidence.
4. **Replies:** does the owner reply to people? Are threads of conversation forming?
5. **Cross-posting:** are Instagram or X posts pasted without rewriting?
6. **Trust:** disclosure on paid posts, AI labels on realistic AI media, unsourced claims.

Write "not provided" for any missing number.

## Output

A one-page audit: 3 strengths, 3 problems with evidence, and 3 experiments for the next 4 weeks with the metric to watch. Use `threads-post` and `threads-weekly-plan` for the fixes.

## Rules (every Threads draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use Meta's AI label where required. Branded, gifted or affiliate content: Meta's Paid partnership label where Threads offers it (recheck; otherwise a plain #ad or paid-partnership line), plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `threads-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

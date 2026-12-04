---
name: X profile audit
description: >-
  Audit an X profile and recent posts from what the owner pastes or the public
  profile: bio, pinned post, header, post mix and reply habits, with next
  experiments. Read-only; no login or scraping.
---
# X profile audit

## Inputs

Profile screenshot (name, handle, bio, link, header, pinned post), the last 20–40 posts with impressions, replies, reposts and bookmarks from X analytics if available, and the account's goal. A public profile may be read normally; no scraping or API pulls without the owner's own tools.

## Check

1. **Bio:** who, for whom, and proof, in under 10 seconds. Link works and matches the goal.
2. **Pinned post:** the best introduction to the account, not an old promo.
3. **Header and photo:** clear at phone size; consistent with the brand's other platforms.
4. **Post mix:** original posts vs replies vs reposts; topics. Is there a recognisable theme?
5. **What works:** top vs bottom posts in the owner's own analytics. Name the pattern with evidence. For any algorithm explanation, use `x-growth-from-ranking-code`.
6. **Replies:** is the owner joining relevant conversations (see `x-article-opportunity-review`)?
7. **Trust:** disclosure on paid posts, unsourced claims, AI-made realistic media without a note.

Write "not provided" for any missing number.

## Output

A one-page audit: 3 strengths, 3 problems with evidence, and 3 experiments for the next 4 weeks with the metric to watch. Review results later with `x-post-results-review`.

## Rules (every X draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use a plain-words AI note (X's own AI-label rules are UNVERIFIED; recheck help.x.com). Branded, gifted or affiliate content: X's Paid Partnership label (secondary source only; recheck), plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `x-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

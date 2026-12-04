---
name: Instagram audit
description: >-
  Audit the owner's own Instagram posts from pasted Insights: outlier multiple,
  hold at 3 seconds, sends per reach, and what to stop making. Analysis only; no
  login.
---
# Instagram audit

The only honest source of what works for an account is that account. Guides in this pack, including this one, are priors. Use the last 30 posts when possible.

## Input

The owner pastes Insights or screenshots: views, reach, interactions, watch time, saves, shares, follows, non-follower share of reach, and, if they have it, the retention graph for a best and worst Reel. A view-count list is enough for a first pass. Do not log in to pull Insights.

## Measure these, and show the working

| Metric | How | What it suggests |
| --- | --- | --- |
| Outlier multiple | views / the account's own median views | a real hit vs a normal day |
| Non-follower reach | % of reach from people who do not follow | whether it travelled |
| Hold at 3s | still watching at 3s / started | whether the hook worked |
| Average watch time | from Insights | whether the middle worked |
| Sends per reach | shares / reach | the strongest share signal you can earn |
| Follows per reach | follows / reach | whether the profile converted the attention |

Rank by outlier multiple and sends per reach, not raw views. A 4,000-view Reel with 90 sends can beat a 60,000-view Reel with 11.

## Patterns

Compare the top five and bottom five. Look at hold at 3 seconds, hook shape, format, length bands, theme, and whether comments were replied to in the first hour. Check day and time last, and only if nothing else shows up. It is rarely the cause.

State each finding as a claim with evidence and a confidence level. With 30 posts you can often see a pattern. With 6 you usually cannot, and saying so is better than inventing one.

A Reel with views and no follows is often a profile problem, not a failed Reel. A Reel with no views is often a hook problem. If non-follower reach is high and follows per reach is low, stop rewriting hooks and go to `instagram-profile`.

## Output

Median views, top and bottom five, what the data actually supports, what to stop, and what to do more of. Hand conclusions to `instagram-weekly-plan` if the owner wants next week's plan built from this evidence. Do not invent reasons the data does not show.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

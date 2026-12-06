---
name: instagram-repurpose
description: >-
  Turn one long asset the owner owns into a week of standalone Instagram Reels
  and carousels. Extracts and drafts only; no posting.
---
# Instagram repurpose

One good long asset often contains several posts. Extract stand-alone pieces; do not summarise the whole thing into one Reel. This overlaps `marketing-social-media` repurposing; use this when the output should be Instagram Reels, carousels and Stories.

## Input

A transcript, article, newsletter, script, call summary or livestream the owner has the right to use. If they give a URL, do not log into anything to fetch it. If the source is their own video, prefer cutting their real footage over a re-record.

## Extract first

List, with counts, before writing:

- Claims that would start an argument
- Numbers (costs, times, percentages)
- Stories with a person, a scene and a cost
- Mechanisms ("the way this actually works")
- Mistakes they admitted
- Lines already quotable as-is

If there are fewer than four solid items, say the asset is thin rather than squeezing out weak posts.

## Then format

- Claim, mistake, or story → Reel (needs a voice and a face).
- Mechanism or numbered list → carousel (needs to be re-read).
- A quotable line → a Story frame, not always a feed post.

Each post must stand alone. Never write "as I said in my latest video". Vary hook shapes so a week's posts from one source do not look like a content mill. Put the strongest claim first, a story midweek, and a mechanism later.

## Output

A short inventory, then a week outline with format, hook shape, and (if footage exists) the timestamp to cut. Draft scripts only one at a time, through `instagram-reel` or `instagram-carousel` and `humanizer`, when the owner asks.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

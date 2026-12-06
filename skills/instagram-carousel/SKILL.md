---
name: instagram-carousel
description: >-
  Draft an Instagram carousel: cover hook, slide-by-slide copy, recap, one call
  to action and a caption. Copy first; no upload.
---
# Instagram carousel

Use a carousel when the idea has sequence and needs to be re-read (steps, a framework, a before/after, a list worth screenshotting). Use a Reel when the idea needs motion, a face, or a payoff that has to be seen happening. If it is one claim, it is probably a Reel, not a carousel.

## Structure

Usually 6–10 slides. The cap is 20; 20 is almost always too long. Under 5, the swipe often never starts.

1. Cover: six words or fewer, big enough to read as a grid thumbnail, plus one line of promise.
2. Stake: why this matters, in one sentence. This slide can also be shown as a second cover, so it cannot be setup-only.
3 to N. One idea per slide: a 3–7 word headline and at most 25 words under it.
N+1. Recap list (the screenshot slide). It must make sense with no other context.
Last. One action: save, comment a keyword, or follow.

Number the slides (3/8). Put the handle small on every slide, because screenshots travel without the profile. Write alt text for the cover at minimum.

Build at 1080×1350 (4:5) and keep cover text inside the middle, clear of the edges, because the grid crop has changed before.

## Files

Do not render PDFs or images unless the owner asks, and never via a new headless-Chrome or installer setup. Copy comes first. After the owner approves the words, they can design in their usual tools, or ask separately for slide art using an existing brand system.

## Output

Numbered slide copy the owner can edit in ten seconds, then a Job B caption (see `instagram-caption`). Run both through `humanizer`. Nothing is uploaded.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

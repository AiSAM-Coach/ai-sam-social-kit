---
name: instagram-shared-rules
description: >-
  Shared safety rules for every Instagram draft skill: drafts only, fact-check,
  AI and paid-partnership disclosure, no login or auto-posting. Load before
  writing Instagram copy or plans.
---
# Instagram shared rules

Use this with the other Instagram draft skills. It does not write posts on its own.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

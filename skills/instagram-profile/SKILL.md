---
name: Instagram profile
description: >-
  Score a public Instagram profile with a 12-part heuristic rubric and draft
  rewrites for the weakest fields. Advisory only; no login or profile edits.
---
# Instagram profile

A profile is a short decision screen after one Reel: is there more of that here, and is it for me. This score is a heuristic, not an official Instagram rating. Most first passes land in the 30s or 40s if scored honestly. Do not inflate the number.

## Input

The owner pastes or screenshots: name field, handle, bio, link destinations, highlight names, pinned posts, and the first nine grid covers. Do not log in.

## Score out of 100

| Item | Points | What full marks look like |
| --- | --- | --- |
| Name field (the bold line, 30 characters) | 12 | Name plus words people actually search |
| Bio first line | 12 | Who it is for and what changes |
| Bio body | 8 | One piece of proof or one plain offer in the remaining 150 characters |
| Pinned three | 10 | Best proof, clearest offer, best introduction to the person |
| Link | 8 | One destination that matches the bio. Five are allowed; two already starts to look like a menu |
| Highlights | 8 | Four to six, named for buyer questions (Pricing, Results, How it works, About) |
| Grid legibility | 8 | First nine covers readable at thumbnail, with chosen Reel covers |
| Photo | 6 | Recognisable, on-brand |
| Handle | 6 | Easy to say and search |
| Category and contact | 6 | Accurate category; contact options that are actually used |
| Recent activity | 10 | The grid looks alive, not abandoned |
| Story presence | 6 | Highlights and a current Story habit |

## Rewrite order

Fix in descending order of points lost. Give copy-ready options, three for the name field, and do not dump every field at once. The owner has to change each one in the app.

Re-score after the rewrite and show the delta honestly. If the remaining gap is a grid, a Story habit, or a pinned post that does not exist yet, say so. That is not a copy rewrite.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

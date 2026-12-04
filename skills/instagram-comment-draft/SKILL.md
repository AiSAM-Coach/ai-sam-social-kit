---
name: Instagram comment draft
description: >-
  Draft comments on other people's Instagram posts that add a specific point and
  do not pitch. Drafts only; no auto-commenting or engagement pods.
---
# Instagram comment draft

Write comments that could only sit under this post. A generic comment is worse than none.

## Input

The owner pastes the post or Reel text, a screenshot, and the account name. If a URL cannot be opened without login, ask them to paste. Do not scrape the feed.

## Types (pick from what the post actually is)

1. Add a datum you can support.
2. Add the missing case.
3. Respectful disagreement: agree first, then the fork.
4. Extend one strong line.
5. Ask the real, specific question.
6. A short receipt of having done the thing (only if true).
7. A factual correction: brief, kind, and certain.
8. A reframe.
9. A one-liner under 10 words, funny or true. Never the default.

## Rules

- One to three sentences. One idea.
- Never open with "Great post", "Love this", "So true", or the creator's name with an exclamation mark.
- No emoji-only comments and no emoji as the first character.
- Never restate the Reel. Never pitch, link, or "check out my page".
- Do not invent a number, a client story, or a shared history.

## Output

Two options of different types, labelled, plus one line on which you would post and why. Run through `humanizer`. For a daily batch, the owner pastes 5–10 posts; return one comment each. Do not keep a secret outreach log. Do not auto-post, automate comments, or buy engagement. Automated engagement can violate Instagram's Terms of Use.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

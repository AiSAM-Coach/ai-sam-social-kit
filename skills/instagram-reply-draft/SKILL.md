---
name: Instagram reply draft
description: >-
  Triage comments under the owner's own Instagram posts and draft replies in
  priority order. Drafts only; the owner pastes replies by hand.
---
# Instagram reply draft

Sort first, then write. Not every comment deserves the same reply.

## Input

The owner pastes comments, with handles if they have them. Screenshots are fine. Do not scrape the thread.

## Buckets

- KEYWORD: they commented the word that was asked for. Deliver what was promised, by hand or through Instagram's own official keyword tools if the owner already uses them.
- LEAD: they describe the problem the owner solves. Answer fully in public, then one soft door, not a pitch.
- SUBSTANCE: adds data, disagrees, or extends. Longest reply on the thread.
- QUESTION: a question many people have. Flag it as a possible Reel (verbatim-question shape) rather than only a reply.
- SUPPORT: a short reaction. A like, and 3–8 words at most.
- NOISE: spam, bad faith, or bait. Usually nothing. Hide abuse with Instagram's own controls. Do not argue.

Write in that order and stop when the value stops.

## How to reply

- Answer the actual question in the comment. Do not send people to DMs for an answer they could have had in public.
- Use their name once, without an exclamation mark. Match their length.
- To a critic: concede the true part first, in their words, then hold the line. Do not recommend a second reply on the same thread, and do not recommend deleting disagreement.
- To a hater: usually no reply. A reply is reach.
- Never invent that the owner already helped this person.

## Output

One block grouped by bucket, each reply copy-ready and humanized, with counts. Nothing is posted until the owner says yes and pastes the replies.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

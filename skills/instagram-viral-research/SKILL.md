---
name: Instagram viral research
description: >-
  Rank public Reels in a niche by how far each beat its own account's median,
  name the hook shape, and draft the owner's version. Research and drafts only.
---
# Instagram viral research

Find what is actually working in a niche, then write the owner's version of those shapes. Copy the structure, never the script, voice or edit. Attribute every row to the account it came from.

## How to rank

Raw views are mostly a function of follower count. Rank on the **outlier multiple**: this Reel's views divided by that account's own recent median views. Above about 3× is a signal. Below about 1.5× is a normal day for that account, however large the number looks.

Prefer accounts within about 10× of the owner's size. A format that works at 2 million followers often works because of that size.

## Input

Ask the owner for 6–12 public accounts (direct, adjacent, and a few much larger ones for format only), or propose a list and wait for approval. Screenshots, pasted view counts, or a Saved collection they paste themselves are enough.

## Hard limits

- Never log into Instagram, never ask for a password, and never use the owner's session to collect data.
- Do not scrape, crawl, loop in the background, or install `yt-dlp` / browser tooling for this skill. If public YouTube Shorts are used as a second corpus, only with data the owner already has or that a sanctioned, already-available tool can fetch.
- Ten accounts and about a dozen Reels each, read at human speed, is the working volume.
- State the sample size and confidence. Forty Reels across six accounts can support a claim. Twelve usually cannot.

Per Reel, capture: handle, follower count if shown, last-12 median views, this Reel's views, the first spoken or on-screen line (verbatim), length, and the end ask.

## Output

Outliers above 3×, which hook shapes over-index in the top third versus the bottom third, unclassified hooks (often the most useful rows), and three original hook lines the owner could say, in their own facts. Save a swipe file only if the owner asks, in approved storage.

This skill does not follow, like, comment or message anyone.

## Shared rules (every Instagram draft)

- Drafts only. Never log in, post, comment, like, follow, share, schedule or send a DM. Never drive a browser or a third-party tool to publish. The owner pastes and posts by hand, or uses Instagram's own official tools after they say yes.
- Fact-check every number, quote, product claim, testimonial and "what's working" claim. If a fact is missing, put `{{placeholder}}` and flag it. Never invent clients, revenue, results, or "I watched your post".
- If the post, Reel, Story, carousel or profile media is AI-generated or AI-altered (especially photorealistic video or realistic-sounding audio), note that Instagram / Meta may require an AI label. For branded, gifted or affiliate content, use Meta's paid partnership label. Recheck the live help pages and this pack's `DISCLOSURE.md`. Do not hide AI use or claim the text is undetectable.
- After drafting, run copy through a `humanizer` or other voice-editing skill so it matches the brand's real voice.
- Platform limits change. Recheck Instagram's live help when a limit matters. Hashtags: up to 5 per post or Reel was announced on 18 Dec 2025 (reported by The Verge, citing Adam Mosseri / @creators). The first-line feed cut is often given as about 125 characters; treat that number as UNVERIFIED unless rechecked this turn.
- Do not install upstream plugins, run README install commands, or write into `~/.claude/`. Save plans and notes only in the owner's approved storage, with no secrets.

Adapted from ideas in [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT, Copyright (c) 2026 Jake Schincariol), pinned at commit `d03c56bb598be770c60b201f94237e5d1a4268a6`. Independently rewritten for internal draft use. Not affiliated with Meta or Instagram. Upstream scores, rubrics and hook lists are heuristics, not official Instagram metrics.

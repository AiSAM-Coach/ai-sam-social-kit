---
name: YouTube package
description: >-
  Draft a YouTube title and thumbnail brief as one unit, rank options, and lint
  length and wording. Use for new videos or repackaging an old one. Drafting
  only.
---
# YouTube package (title + thumbnail)

The title and thumbnail are one promise told twice in different words. Write them together.

## Inputs

The video's real content (script, transcript or outline), who it is for, and the one thing a viewer gets. If the payoff is not in the video, do not promise it.

## Steps

1. Write the promise in one plain sentence: "After this, you can ___."
2. Draft 10 titles. Mix angles: a specific result, a number, a named thing, a mistake to avoid, a before/after. Front-load the subject so a cut-off title still makes sense.
3. Lint each: aim for about 60 characters or fewer so it survives truncation (heuristic, not a YouTube rule); no more than two ALL-CAPS words; no claim the video does not prove; no clickbait the first 30 seconds would betray.
4. Keep the best 3. For each, write a thumbnail brief: subject and expression, framing, 0–3 words of overlay text that do NOT repeat the title, background and contrast note, and what it looks like at phone-feed size.
5. If the thumbnail or a face in it is AI-made and realistic, flag the disclosure question in `youtube-shared-rules`.

## Output

A table of the top 3 (title, character count, thumbnail words, why it fits), the full thumbnail brief for the pick, and any facts to confirm. End with: **ship it, or change it?**

## Rules (every YouTube draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use YouTube Studio's "AI use" (altered or synthetic content) setting. Branded, gifted or affiliate content: the "Paid promotion" box in video details, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `youtube-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

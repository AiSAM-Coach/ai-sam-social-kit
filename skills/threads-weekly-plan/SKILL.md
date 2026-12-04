---
name: Threads weekly plan
description: >-
  Draft a one-week Threads plan from the owner's goals and real material: post
  mix, daily drafts to write, reply time blocks and what to measure. Planning
  only; no scheduling.
---
# Threads weekly plan

## Inputs

The owner's goal for the week (followers, site visits, a launch, conversation), 3–5 content pillars, real material available (stories, photos, results, questions from customers), and last week's results if any.

## Plan

1. **Mix for 7 days:** takes, questions, useful posts, stories and at most 1–2 promotional posts. Say the ratio and why.
2. **Daily line items:** date, type, pillar, first-line idea, and the material it uses. Mark anything that needs a fact the owner must confirm.
3. **Reply blocks:** suggest when the owner checks replies (heuristic; adjust to their schedule). Replies are drafted with `threads-reply`.
4. **Repurpose:** which items can come from existing Instagram, X or blog content, rewritten for Threads tone (not pasted).
5. **Measure:** 1–2 metrics from the owner's Threads insights (replies per post, profile visits, link clicks). No made-up baselines.

## Output

A 7-row table plus a short note on the experiment for the week. Draft each post with `threads-post`. Nothing is scheduled by this skill.

## Rules (every Threads draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use Meta's AI label where required. Branded, gifted or affiliate content: Meta's Paid partnership label where Threads offers it (recheck; otherwise a plain #ad or paid-partnership line), plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `threads-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

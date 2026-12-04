---
name: Facebook comment reply
description: >-
  Triage comments and Page messages the owner pastes and draft replies,
  including complaints and scam warnings. Drafting only; the owner replies.
---
# Facebook comment reply

## Triage

Sort what the owner pastes into: question, order or booking request, praise, complaint, misinformation, spam or scam, and abuse.

## Draft replies

- **Questions:** answer in 1–3 sentences using only confirmed facts (prices, hours, stock). If unknown, write `{{placeholder}}`.
- **Orders or bookings:** move to a private message or the official booking channel; never take card details in comments.
- **Complaints:** acknowledge, one concrete next step, move to private message. No arguing, no blame, no promises of refunds unless the owner approved them.
- **Misinformation about the brand:** a calm correction with a source.
- **Scams or impersonators:** draft a public warning and suggest the owner report it in Facebook. Do not reply to the scammer.
- **Abuse:** suggest hide or report; no reply.

## Output

A table: comment, type, draft reply (or "hide/report" or "skip"), and flags. The owner sends replies in Facebook or Meta Business Suite.

## Rules (every Facebook draft)

- Drafts only. Never log in, post, upload, comment, like, follow, schedule or send a DM. Never drive a browser, scraper or third-party publisher. The owner presses post.
- Fact-check every number, price, quote, claim and result. Missing fact: write `{{placeholder}}` and flag it. Never invent results, clients or testimonials.
- Realistic AI-made or AI-altered media: remind the owner to use Meta's AI label ("AI info") where required. Branded, gifted or affiliate content: Meta's Paid partnership / branded content tool, plus a plain-words disclosure. See this pack's `DISCLOSURE.md` and `facebook-shared-rules`.
- Research only from what the owner pastes or public pages opened normally. No scraping, cookies or logged-in sessions.
- Run final copy through `humanizer`. Limits change: recheck live before relying on a number.

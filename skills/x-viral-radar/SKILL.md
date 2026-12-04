---
name: x-viral-radar
description: >-
  Use when the owner asks for 爆款雷达, viral X remixes, or a daily scan of what's
  working in their niche. It ranks the top 5 outlier posts by real metrics,
  writes a remix of each in the owner's voice, and adds 3 reply ideas, all as
  one-tap intent links. Drafts only; the owner presses post.
---
# X 爆款雷达 (x-viral-radar)

A reusable draft skill for the owner and, later, for student 一人公司 / OPC creators going 出海. Study principles from accounts that already scan viral posts. Never copy another creator's wording, hooks, or skill text.

Each run produces a ranked top 5, one remix per post, three reply ideas for live threads, and one-tap `x.com/intent/post` links. The owner (or student) presses post. Nothing is published from this skill.

## Hard rules

- Never log in to the owner's X account. Never like, follow, unfollow, reply, quote, or post from it. Never call `create_posts` or any write tool. Never drive a browser session as the owner.
- Deliver one-tap intent links only. The owner presses post.
- Use public / built-in `x` namespace reads (`search_posts_all`, `get_posts_by_ids`). Do not use the owner's X write connection for this job.
- Fact-check every number from the API. Re-fetch the shortlisted posts with `get_posts_by_ids` before reporting. If a metric is missing, write `{{placeholder}}` and flag it. Never invent views, likes, or follower counts.
- Do not request `verified_followers_count` (not authorized on this connection). Use `public_metrics.followers_count`.
- Adapt the idea, never the wording. Do not copy distinctive lines, lists, or hooks.
- Skip: token / NFT / presale / airdrop / giveaway shills; follow-for-follow and 蓝V互关; Claude-account or group-buy content; 白嫖 / unlimited-token pitches; "money printer" / 印钞机 hype; project promo that is mostly "look at @token"; scam or unverified income-flex used as the hook.
- Respect X read limits: at most 30 reads/min and 1,000/day. Stay around 10 calls per run. Stop if the remaining daily budget is under 20.
- Do not create routines, auto-unfollow, or auto-engage. This skill only drafts.

## Setup (once per owner)

Store these in a short setup note next to the radar output folder, then reuse them:

1. **Handle and niche keywords.** Example: `{{niche}}`, `AI agent`, `solo founder`, `一人公司`, `出海`. Replace these with the account's own niche.
2. **Language.** Default is Simplified Chinese. Mix in English only if the owner's own posts do. Keep Bahasa Melayu for replies to Malay speakers, not as the default.
3. **Voice samples.** 3–5 of the owner's own posts (exact text + permalink). Write remixes and replies in that voice: short, plain, first person, usually 1–3 lines. Do not invent slang or experiences the owner did not have.
4. **Output path.** For example `radar/YYYY-MM-DD.md` in the owner's work folder.
5. **Optional skip list.** Accounts or topics the owner never wants remixed.

## Each run

### 1. Search (about 4–6 calls)

Window: last 24–72 hours. Pass `start_time` as ISO UTC (for example `2026-12-01T15:00:00Z`). Do not use `since:` date operators unless `start_time` is unavailable.

`max_results` is capped at 25 even if a higher number is requested. Ask for 25.

`min_likes` / `min_reposts` are stripped by this MCP (the search API here has no engagement filter). Do not add them; rank after the results come back.

Use `sort_order=relevancy` for discovery. Optionally add one `recency` search over the last 24 hours to find live reply targets. At most one extra page (`pagination_token` / `next_token`) if the first page is thin. Do not paginate further.

Suggested queries (adapt to the setup keywords; spaces are AND):

- `("{{niche}}" OR {{keyword}}) -is:retweet`
- `(一人公司 OR 出海) (AI OR bot OR agent) -is:retweet`
- `("AI agent" OR "AI agents") (solo OR founder OR OPC OR 一人公司) -is:retweet -is:reply`
- `(Web3 OR web3) ("AI agent" OR bot) -is:retweet -is:reply`

Lean fields, to keep payloads small (very long `note_tweet` + `description` payloads have been truncated when written to preview files):

- `expansions`: `author_id`
- `post.fields`: `created_at,public_metrics,author_id,lang,conversation_id,text`
- `user.fields`: `username,name,public_metrics`

If a post is longer than 280 characters, the full text is in `note_tweet.text` (the tool may add this field). Read that, not the truncated `text`.

### 2. Rank a top 5

Join each post to its author via `author_id`. Compute:

- `imp_ratio = impressions / max(followers, 1)`
- `like_ratio = likes / max(followers, 1)`

Floors and ranking:

- Drop posts under 100 impressions, unless the owner is very small and you flag it.
- Dampen brand-new tiny accounts: also compute `imp_ratio_damped = impressions / max(followers, 50)` so a 3-follower intro post cannot top the list.
- Sort candidates by `imp_ratio_damped`, then impressions, then likes + bookmarks.
- Also keep absolute standouts in-niche (about 1,000+ impressions, or 20+ bookmarks) even if `imp_ratio` is below 1, as long as they are not mega-account baseline traffic and they pass the skip list.
- Remix list: prefer originals and quotes. Replies can be reply targets, not remix sources, unless the reply itself is the outlier.
- Skip the owner's own posts, retweets, and everything in the skip list above.
- Deduplicate by post id across queries.

Then call `get_posts_by_ids` once on the shortlist (and on the three reply targets if they are not already in that list) to confirm metrics and pull full text. Report the confirmed numbers.

### 3. Write one remix per post

For each of the top 5:

- State the pattern in one line (why it worked). This is interpretation; label it as such.
- Write 1 remix in the owner's voice: 1–3 short lines, Simplified Chinese by default, often ending in a real question.
- Adapt the idea. Do not reuse their list, numbers, distinctive metaphors, or hook sentence.
- Do not invent work, results, or setups the owner has not confirmed. If a line would attribute a new personal fact to the owner, flag it and rewrite around a method or a question instead.
- Stay clear of tomorrow's already-scheduled drafts if a daily pack exists.
- Keep the draft in the owner's usual length band when known.

### 4. Three reply ideas for big live threads

Pick 3 in-niche threads from the last 24–48 hours with real reply volume (and usually a few hundred impressions or more). Prefer open questions or useful posts, not engagement-bait.

Skip shill threads, 蓝V互关, and threads the owner already replied to in this window. If the only high-reply threads are promos, say so and pick the best mid-size genuine threads instead of forcing a reply under a scam post.

Replies: 1–2 lines, owner's voice, add something they actually do, no copied jokes.

### 5. Intent links and the 280 cap

Build `https://x.com/intent/post?text=` plus URL-encoded text. For replies, add `in_reply_to={id}`.

Weighted length: CJK and emoji count as 2, other characters (including newlines and spaces) count as 1. Cap is 280. Do not include a raw URL unless you have also counted it (a link is typically heavier than its visible characters).

Check by decoding the `text=` value back to the draft and confirming it matches. If a draft is over 280, cut it; do not ship an over-limit link.

Python check:

```python
from urllib.parse import quote, unquote

def weighted_len(s):
    n = 0
    for ch in s:
        o = ord(ch)
        if (0x1100 <= o <= 0x11FF or 0x2E80 <= o <= 0x9FFF
            or 0xA960 <= o <= 0xA97F or 0xAC00 <= o <= 0xD7AF
            or 0xF900 <= o <= 0xFAFF or 0xFE10 <= o <= 0xFE1F
            or 0xFE30 <= o <= 0xFE4F or 0xFF00 <= o <= 0xFFEF
            or 0x1F000 <= o <= 0x1FFFF or 0x20000 <= o <= 0x2CEAF
            or 0x2300 <= o <= 0x23FF or 0x2600 <= o <= 0x27BF
            or 0x2B00 <= o <= 0x2BFF or 0xFE00 <= o <= 0xFE0F
            or o == 0x200D or o > 0xFFFF):
            n += 2
        else:
            n += 1
    return n

def intent_url(text, reply_to=None):
    enc = quote(text, safe="")
    assert unquote(enc) == text
    if weighted_len(text) > 280:
        raise ValueError("over 280")
    if reply_to:
        return f"https://x.com/intent/post?in_reply_to={reply_to}&text={enc}"
    return f"https://x.com/intent/post?text={enc}"
```

### 6. Write the output file

Save to the setup path, usually `radar/YYYY-MM-DD.md`, with:

- Pull time and zone, window, query count, and remaining read budget if known
- Top 5: author, followers, impressions, likes, replies, bookmarks, `imp_ratio`, permalink, one-line pattern, remix text, weighted length, intent link
- 3 reply ideas: target permalink, metrics, draft, intent link
- Skipped high-impression posts, with the reason
- Issues / unverified items / sample limits

## Call budget (aim for about 10)

1. 4 keyword searches (relevancy, 72h)
2. 1 recency or 24h search for live reply targets, or 1 extra page if the first page is thin
3. 1 `get_posts_by_ids` on the shortlist

Stop there unless a confirm call fails (then retry that call once).

## What this skill does not do

It does not auto-post, auto-reply, auto-like, auto-follow, or auto-unfollow. It does not promise growth. It does not install itself as a routine; the owner or the parent agent decides when it runs and whether to save it as a skill or a student template.

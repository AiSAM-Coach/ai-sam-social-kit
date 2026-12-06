# AI Sam Social Kit

Draft-only agent skills (`SKILL.md` files) for running social media with an AI agent: Instagram, Facebook, YouTube, X, TikTok, Threads and 小红书 (Xiaohongshu). They work with any agent that reads Agent Skills, such as Claude Code, Cursor or Codex.

There are **53 skills** in `skills/`.

**Drafts only.** No skill logs in, scrapes, posts, schedules, comments, likes, follows or sends DMs. The agent writes; a human reads, checks and presses post.

## What every skill enforces

- **Drafts only.** The owner publishes by hand, or with the platform's own official tools.
- **Fact-check.** Every number, price, quote and result needs a source. Missing facts become `{{placeholder}}` (or `{{待补}}` on Xiaohongshu skills) and get flagged.
- **Disclosure.** Realistic AI-made media gets the platform's AI label. Paid, gifted or affiliate content gets the paid-partnership tool plus plain words. See [DISCLOSURE.md](DISCLOSURE.md).
- **No login or scraping.** Research uses only what the owner pastes, or public pages opened normally.
- **Recheck limits.** Platform numbers are cited with sources and marked UNVERIFIED where they were not confirmed. Recheck them live before relying on one.

Each platform has a `<platform>-shared-rules` skill. Load it first.

## Install

Copy the skill folders you want from `skills/` into your agent's skills directory, then read each `SKILL.md` before use. A skill folder needs no scripts to work; included scripts are optional helpers. There are no dependencies or install commands. `scripts/check-skills.mjs` only checks this repo, and CI runs it.

### Claude Code

Project-local (shared with a repo):

```bash
mkdir -p .claude/skills
cp -R skills/instagram-shared-rules .claude/skills/
# repeat for any other skill folder you need
```

User-wide:

```bash
mkdir -p ~/.claude/skills
cp -R skills/* ~/.claude/skills/
```

### Cursor (and other SKILL.md agents)

Copy the folders you want into the project's or the user's skills directory (the one your agent already loads `SKILL.md` files from). Restart or refresh the agent if it caches the skill list.

### Codex

Copy the same `SKILL.md` folders into Codex's skills directory, or add them as a local plugin if you already use that flow. No marketplace install is required.

Some skills mention a `humanizer` pass — any voice or style-editing skill will do. After drafting, load the matching `<platform>-shared-rules` skill as well.

## Skills

### Instagram

| Skill | What it does |
| --- | --- |
| [`instagram-audit`](skills/instagram-audit/SKILL.md) | Audit the owner's own Instagram posts from pasted Insights: outlier multiple, hold at 3 seconds, sends per reach, and what to stop making. Analysis only; no login. |
| [`instagram-caption`](skills/instagram-caption/SKILL.md) | Draft and lint an Instagram caption: the visible first line, body, one ask, search phrases and up to five hashtags. Drafting only; no posting. |
| [`instagram-carousel`](skills/instagram-carousel/SKILL.md) | Draft an Instagram carousel: cover hook, slide-by-slide copy, recap, one call to action and a caption. Copy first; no upload. |
| [`instagram-comment-draft`](skills/instagram-comment-draft/SKILL.md) | Draft comments on other people's Instagram posts that add a specific point and do not pitch. Drafts only; no auto-commenting or engagement pods. |
| [`instagram-dm-draft`](skills/instagram-dm-draft/SKILL.md) | Draft Instagram DMs for keyword delivery, warm follow-up or a specific collab pitch, plus two follow-ups. Drafts only; no bulk or auto-send. |
| [`instagram-profile`](skills/instagram-profile/SKILL.md) | Score a public Instagram profile with a 12-part heuristic rubric and draft rewrites for the weakest fields. Advisory only; no login or profile edits. |
| [`instagram-reel`](skills/instagram-reel/SKILL.md) | Draft an Instagram Reel from one true idea: three hook options, a spoken script, on-screen text and a timed beat sheet. Drafting only; no posting. |
| [`instagram-reply-draft`](skills/instagram-reply-draft/SKILL.md) | Triage comments under the owner's own Instagram posts and draft replies in priority order. Drafts only; the owner pastes replies by hand. |
| [`instagram-repurpose`](skills/instagram-repurpose/SKILL.md) | Turn one long asset the owner owns into a week of standalone Instagram Reels and carousels. Extracts and drafts only; no posting. |
| [`instagram-shared-rules`](skills/instagram-shared-rules/SKILL.md) | Shared safety rules for every Instagram draft skill: drafts only, fact-check, AI and paid-partnership disclosure, no login or auto-posting. Load before writing Instagram copy or plans. |
| [`instagram-story`](skills/instagram-story/SKILL.md) | Draft a day's Instagram Stories: frame order, sticker choice, and a conversation funnel that starts only after someone taps. Drafting only. |
| [`instagram-viral-research`](skills/instagram-viral-research/SKILL.md) | Rank public Reels in a niche by how far each beat its own account's median, name the hook shape, and draft the owner's version. Research and drafts only. |
| [`instagram-weekly-plan`](skills/instagram-weekly-plan/SKILL.md) | Draft a week's Instagram plan: formats, angles from real events, timing notes and a short engagement list. A plan only; nothing is scheduled. |

### Facebook (Pages, Reels, Groups)

| Skill | What it does |
| --- | --- |
| [`facebook-comment-reply`](skills/facebook-comment-reply/SKILL.md) | Triage comments and Page messages the owner pastes and draft replies, including complaints and scam warnings. Drafting only; the owner replies. |
| [`facebook-group-post`](skills/facebook-group-post/SKILL.md) | Draft a post for a Facebook Group the owner runs or belongs to: rule check, value-first copy, discussion prompt and moderation notes. Drafting only. |
| [`facebook-page-audit`](skills/facebook-page-audit/SKILL.md) | Audit a Facebook Page from what the owner pastes or exports (Page info, recent posts, Meta Business Suite insights): profile, content mix, and next experiments. Read-only; no login or scraping. |
| [`facebook-page-post`](skills/facebook-page-post/SKILL.md) | Draft a Facebook Page post (text, photo, link or album): first lines, body, one ask, link placement and alt text. Drafting only; no posting. |
| [`facebook-reel`](skills/facebook-reel/SKILL.md) | Draft a Facebook Reel: hook, beat script with on-screen text, caption and cross-post notes from Instagram. Drafting only; no upload. |
| [`facebook-shared-rules`](skills/facebook-shared-rules/SKILL.md) | Shared safety rules and sourced platform notes for every Facebook draft skill (Pages, Reels, Groups): drafts only, fact-check, AI and paid-partnership disclosure, no login or scraping. Load before writing Facebook copy or plans. |

### YouTube (long-form + Shorts)

| Skill | What it does |
| --- | --- |
| [`youtube-channel-audit`](skills/youtube-channel-audit/SKILL.md) | Audit a YouTube channel from what the owner pastes or exports (Studio analytics, video list, channel page): packaging, retention, topics, and the next 3 experiments. Read-only; no login or scraping. |
| [`youtube-comment-reply`](skills/youtube-comment-reply/SKILL.md) | Triage comments the owner pastes from their own YouTube videos and draft replies, pin suggestions and video ideas. Drafting only; the owner replies. |
| [`youtube-description-and-chapters`](skills/youtube-description-and-chapters/SKILL.md) | Draft a YouTube description (first lines, links, disclosure lines) and valid chapter timestamps from a transcript or edit notes. Drafting only. |
| [`youtube-package`](skills/youtube-package/SKILL.md) | Draft a YouTube title and thumbnail brief as one unit, rank options, and lint length and wording. Use for new videos or repackaging an old one. Drafting only. |
| [`youtube-script`](skills/youtube-script/SKILL.md) | Draft a long-form YouTube script: two scored hook options, the turn, beats with on-screen notes, payoff and one ask, with a runtime estimate. Drafting only. |
| [`youtube-shared-rules`](skills/youtube-shared-rules/SKILL.md) | Shared safety rules and sourced platform facts for every YouTube draft skill (long-form and Shorts): drafts only, fact-check, AI and paid-promotion disclosure, no login or scraping. Load before writing YouTube copy or plans. |
| [`youtube-shorts`](skills/youtube-shorts/SKILL.md) | Draft YouTube Shorts: pick self-contained moments from a long video's transcript or write a new Short, with a new first line, on-screen text and a loop point. Drafting only. |

### X (Twitter)

| Skill | What it does |
| --- | --- |
| [`x-article-opportunity-review`](skills/x-article-opportunity-review/SKILL.md) | Use when evaluating a conversation or topic for an X reply or Article, then planning an original source-backed draft. Research and drafting only. |
| [`x-growth-from-ranking-code`](skills/x-growth-from-ranking-code/SKILL.md) | Ground X (Twitter) growth advice only in X's published recommendation algorithm (twitter/the-algorithm, twitter/the-algorithm-ml, X Engineering blog). Quotes the documented heavy-ranker engagement weights with file links and flags that the published code may be out of date vs production. Use before giving any X reach or engagement advice. |
| [`x-post-results-review`](skills/x-post-results-review/SKILL.md) | Use when reviewing X post performance and selecting evidence-led next content experiments. No automatic skill changes or new schedules. |
| [`x-profile-audit`](skills/x-profile-audit/SKILL.md) | Audit an X profile and recent posts from what the owner pastes or the public profile: bio, pinned post, header, post mix and reply habits, with next experiments. Read-only; no login or scraping. |
| [`x-real-voice-editor`](skills/x-real-voice-editor/SKILL.md) | Use when writing or editing X posts, replies, threads or Articles to match the owner's real voice, remove generic AI phrasing and preserve factual accuracy. Drafting only. |
| [`x-shared-rules`](skills/x-shared-rules/SKILL.md) | Shared safety rules and platform notes for the new X draft skills, and how they chain with the existing x-real-voice-editor, x-growth-from-ranking-code, x-post-results-review and x-article-opportunity-review skills. |
| [`x-thread-builder`](skills/x-thread-builder/SKILL.md) | Structure an X thread from real material: opener, one idea per post, proof, payoff and a single ask, with per-post character counts. Drafting only; hand to x-real-voice-editor before the owner posts. |
| [`x-viral-radar`](skills/x-viral-radar/SKILL.md) | Use when the owner asks for 爆款雷达, viral X remixes, or a daily scan of what's working in their niche. It ranks the top 5 outlier posts by real metrics, writes a remix of each in the owner's voice, and adds 3 reply ideas, all as one-tap intent links. Drafts only; the owner presses post. |
| [`x-weekly-plan`](skills/x-weekly-plan/SKILL.md) | Draft a one-week X plan from the owner's goals and real material: daily posts, one thread or Article, reply targets chosen by the owner, and what to measure. Planning only; no scheduling. |

### TikTok

| Skill | What it does |
| --- | --- |
| [`tiktok-account-audit`](skills/tiktok-account-audit/SKILL.md) | Audit a TikTok account from what the owner pastes or exports (profile, recent videos, TikTok Studio analytics): profile, hooks, retention, and next experiments. Read-only; no login or scraping. |
| [`tiktok-caption`](skills/tiktok-caption/SKILL.md) | Draft a TikTok caption with search words up front, one ask and a few specific hashtags, plus cover text. Drafting only; no posting. |
| [`tiktok-comment-reply`](skills/tiktok-comment-reply/SKILL.md) | Triage comments the owner pastes from their own TikTok videos and draft text replies or reply-video ideas. Drafting only; the owner replies. |
| [`tiktok-hook-and-script`](skills/tiktok-hook-and-script/SKILL.md) | Draft a TikTok video: 5 hook options for the first 1–3 seconds, a beat script with on-screen text and shot notes, payoff and one ask. Drafting only. |
| [`tiktok-shared-rules`](skills/tiktok-shared-rules/SKILL.md) | Shared safety rules and sourced platform notes for every TikTok draft skill: drafts only, fact-check, AI-generated content and branded content disclosure, no login or scraping. Load before writing TikTok copy or plans. |
| [`tiktok-trend-research`](skills/tiktok-trend-research/SKILL.md) | Turn trends the owner sees, pastes or opens on public pages into on-brand TikTok ideas with fit and risk checks. Research only; no scraping or login. |

### Threads

| Skill | What it does |
| --- | --- |
| [`threads-post`](skills/threads-post/SKILL.md) | Draft a Threads post or multi-post chain: a first line that starts a conversation, 500-character fit, one topic tag and an optional text attachment. Drafting only; no posting. |
| [`threads-profile-audit`](skills/threads-profile-audit/SKILL.md) | Audit a Threads profile and recent posts from what the owner pastes or the public profile: bio, links, post patterns, reply habits and next experiments. Read-only; no login or scraping. |
| [`threads-reply`](skills/threads-reply/SKILL.md) | Draft replies to comments on the owner's Threads posts, and thoughtful replies to other people's posts the owner chooses. Drafting only; the owner replies. |
| [`threads-shared-rules`](skills/threads-shared-rules/SKILL.md) | Shared safety rules and sourced platform notes for every Threads draft skill: drafts only, fact-check, AI and paid-partnership disclosure, no login or scraping. Load before writing Threads posts, replies or plans. |
| [`threads-weekly-plan`](skills/threads-weekly-plan/SKILL.md) | Draft a one-week Threads plan from the owner's goals and real material: post mix, daily drafts to write, reply time blocks and what to measure. Planning only; no scheduling. |

### 小红书 (Xiaohongshu)

| Skill | What it does |
| --- | --- |
| [`xiaohongshu-account-launch`](skills/xiaohongshu-account-launch/SKILL.md) | Use when starting, growing or monetising a Xiaohongshu (小红书 / RED) account, or adapting X/English content for Xiaohongshu: positioning, benchmarking, first 10 notes, review loop, commercial path. |
| [`xiaohongshu-comment-reply`](skills/xiaohongshu-comment-reply/SKILL.md) | 整理主人贴来的小红书评论和私信，分类并起草回复，挑出可做新笔记的问题。 Draft replies to Xiaohongshu comments the owner pastes. 只出草稿，主人自己回。 |
| [`xiaohongshu-compliance-check`](skills/xiaohongshu-compliance-check/SKILL.md) | 小红书发布前自查：极限词、功效夸大、站外导流、软广未披露、AI 未声明、侵权素材，给出可替换的改法。Pre-publish risk check for a Xiaohongshu draft. 只审稿。 |
| [`xiaohongshu-note-body-and-tags`](skills/xiaohongshu-note-body-and-tags/SKILL.md) | 写小红书笔记正文和话题标签：开头、分段干货、关键词布局、一个互动引导、配图顺序。Draft a Xiaohongshu 笔记 body, image order and tags in Chinese. 只出草稿。 |
| [`xiaohongshu-note-review`](skills/xiaohongshu-note-review/SKILL.md) | 小红书笔记复盘：根据主人提供的笔记数据（曝光、点击、点赞、收藏、评论、涨粉），找出原因并给下一轮实验。Review Xiaohongshu note results. 只读，不登录不抓取。 |
| [`xiaohongshu-note-title-and-cover`](skills/xiaohongshu-note-title-and-cover/SKILL.md) | 写小红书笔记的标题和封面方案（封面大字、构图、3:4 竖图），给 5 个标题选 2 个。Draft a Xiaohongshu 笔记 title and cover brief in Chinese. 只出草稿。 |
| [`xiaohongshu-shared-rules`](skills/xiaohongshu-shared-rules/SKILL.md) | 小红书（RED）草稿技能的通用规则和平台要点：只出草稿、事实核查、AI 内容声明、商业合作披露、不登录不抓取。Shared rules for every xiaohongshu-* draft skill. |

## Licence

[MIT](LICENSE). Copyright (c) 2026 AiSAM-Coach. Third-party notices and source credits are in [ATTRIBUTION.md](ATTRIBUTION.md). Please keep those notices if you redistribute.

This project is not affiliated with Meta, Instagram, Facebook, Threads, YouTube, Google, TikTok, ByteDance, X Corp or Xiaohongshu.

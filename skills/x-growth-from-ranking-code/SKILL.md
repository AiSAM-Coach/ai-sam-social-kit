---
name: x-growth-from-ranking-code
description: Ground X (Twitter) growth advice only in X's published recommendation algorithm (twitter/the-algorithm, twitter/the-algorithm-ml, X Engineering blog). Quotes the documented heavy-ranker engagement weights with file links and flags that the published code may be out of date vs production. Use before giving any X reach or engagement advice.
---

# X growth from the published ranking code

DRAFT template. **Scope rule:** use only what X published. No growth folklore ("post at 9am", "links kill reach", hashtag counts, etc.). If a claim isn't in the sources below, say "not in the published code" or leave it out.

## Staleness warning (state this every time)
- The published code is a snapshot and **may be out of date with production**. The ML README itself says the exact weights "can be adjusted at any time" and that there "may be small differences from the production model" ([recap README](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)).
- The weights table is dated **April 5, 2023**. That README's last commit was 2023-04-06 (GitHub API, checked 1 Nov 2026 MYT).
- `HomeGlobalParams.scala` on `main` was last changed 2025-09-03 (commit c54bec0d4e). There the weights default to 0.0 and the real values come from unpublished feature-switch config (below). So **the current production weights are not public**.
- Cannot verify whether the recommendation algorithm was later replaced or retrained (UNVERIFIED). Re-check the repos for new commits and the X Engineering blog before relying on this.

## What the sources say
- Overview: the home timeline mixes candidates, then ranks them with a ~48M-parameter neural network trained on interactions, using thousands of features, outputting ten labels (probabilities of engagement) used as the score ([X Engineering blog, via Wayback copy; live URL returned 403](https://web.archive.org/web/20240302003759/https://blog.x.com/engineering/en_us/topics/open-source/2023/twitter-recommendation-algorithm); repo [README](https://github.com/twitter/the-algorithm/blob/main/README.md), [home-mixer](https://github.com/twitter/the-algorithm/blob/main/home-mixer/README.md)).
- Score = weighted sum across predicted engagement probabilities: `score = sum_i (weight_i * probability_i)` ([recap README](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md)).
- The weights were "originally set so that, on average, each weighted engagement probability contributes a near-equal amount to the score", and later adjusted "to optimize for platform metrics" (same README). So the weights alone do not say which action is "worth" more in practice.

## Documented weights (April 5, 2023) ([recap README, lines 31-40](https://github.com/twitter/the-algorithm-ml/blob/main/projects/home/recap/README.md))
| Parameter | Weight | README description of the predicted probability |
|---|---|---|
| `scored_tweets_model_weight_fav` | 0.5 | user favorites the Tweet |
| `..._retweet` | 1.0 | user Retweets |
| `..._reply` | 13.5 | user replies |
| `..._good_profile_click` | 12.0 | opens author profile and Likes or replies to a Tweet |
| `..._video_playback50` | 0.005 | (video) watches at least half |
| `..._reply_engaged_by_author` | 75.0 | user replies and the author engages that reply |
| `..._good_click` | 11.0 | clicks into the conversation and replies or Likes |
| `..._good_click_v2` | 10.0 | clicks into the conversation and stays at least 2 minutes |
| `..._negative_feedback_v2` | -74.0 | "show less often" on the Tweet/author, block, or mute |
| `..._report` | -369.0 | clicks Report Tweet |
- These multiply a *predicted probability*, not a count. A high weight on a rare event can matter as much as a low weight on a common one.

## What the code shows beyond the table
- 2023 code (commit [72eda9a24f `ScoredTweetsParam.scala`](https://github.com/twitter/the-algorithm/blob/72eda9a24f/home-mixer/server/src/main/scala/com/twitter/home_mixer/product/scored_tweets/param/ScoredTweetsParam.scala)) defines additional weights: `tweet_detail_dwell`, `profile_dwelled`, `bookmark`, `share`, `share_menu_click`, `weak_negative_feedback`, `strong_negative_feedback`. Code defaults there were 1.0 for most README-table items and 0.0 for those extras, so the code defaults do not equal the README table. The real values were set via feature-switch config that was not published.
- Current `main` ([`HomeGlobalParams.scala`](https://github.com/twitter/the-algorithm/blob/main/home-mixer/server/src/main/scala/com/twitter/home_mixer/param/HomeGlobalParams.scala), `ModelWeights` object, around L786 onward) lists `home_mixer_model_weight_*` params including `fav, retweet, reply, good_profile_click, video_playback50, video_quality_viewed, reply_engaged_by_author, good_click(_v1/_v2), tweet_detail_dwell, profile_dwelled, bookmark, share, share_menu_click, negative_feedback_v2, report, weak/strong_negative_feedback, dwell, open_link, screenshot, video_watch_time_ms` plus `dwell_0..4`. **Every default is 0.0** (bounded -10000 to 10000), so values live outside the repo.
- Which predicted-score features exist: [`PredictedScoreFeature.scala`](https://github.com/twitter/the-algorithm/blob/main/home-mixer/server/src/main/scala/com/twitter/home_mixer/model/PredictedScoreFeature.scala).
- Model code and config: [the-algorithm-ml](https://github.com/twitter/the-algorithm-ml). The repo has no real training data (README disclaimer).

## How to use this for advice
1. Say what the published sources show, with the date (April 2023 table) and the staleness warning.
2. Allowed inference: the 2023 table placed far more weight on replies, conversation clicks, profile clicks, and author-engaged replies than on likes, and gave large negative weights to negative feedback and reports. State it as "in the 2023 table", not "X rewards X now".
3. Do not infer tactics (timing, length, links, media type, hashtags, posting frequency) from the table. Those need other evidence, which this skill excludes.
4. Candidate sourcing, filters, author diversity, and other heuristics have their own code paths in home-mixer. Read them before claiming anything about them. This draft did not audit them (UNVERIFIED).
5. For the user's own account, point to X Analytics and measured results, which say more than the 2023 weights.
6. Never promise reach. Never suggest engagement pods, bots, or buying engagement.

## Not verified in this draft
- X help-center pages (help.x.com returned 403), so nothing here relies on them.
- Whether the weights table is still used in production in 2026.

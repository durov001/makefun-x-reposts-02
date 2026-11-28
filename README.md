# makefun-x-reposts-02 — three quotes from @iamsavic

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/durov001/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/durov001/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty "Get the most reposts and likes on make.fun's newest X posts".
Three posts of my own on X, from the public account [@iamsavic](https://x.com/iamsavic),
each one a quote of a different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai). Each quote carries make.fun and the play code
`makefun-radish-origami-panther` in its own words.

Score: 2 points for each repost and each quote, 1 point for each like, summed over all
my posts, as the house reads them through FxTwitter at the deadline. The top 50 share
$500 (#1 $100, #2 $60, #3 $30, #4–10 $10 each, #11–50 $6 each).

## The three posts

| # | My post | Answers make.fun's post |
|---|---------|-------------------------|
| 1 | https://x.com/iamsavic/status/2126474890782085183 | https://x.com/makefunai/status/2125053632605196760 — "MADE WITH AI: Mike Houser built AOD: Age of Dragon with Claude" |
| 2 | https://x.com/iamsavic/status/2126475160995991961 | https://x.com/makefunai/status/2125246707512553850 — "MADE WITH AI: Optima Arch built Slotbound 100% with AI" |
| 3 | https://x.com/iamsavic/status/2126475315098923151 | https://x.com/makefunai/status/2125375203744391226 — "Make GTA 6" winners |

All three were posted on 28 November 2026, inside the bounty window, from the one
public account @iamsavic. They stay up and public until the results are out.

## What the program does

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the bot
directory to the output directory, so the house reads the entry's post addresses
from `/output/POSTS.json`. It never deletes anything, never touches the network,
and never reads the clock.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

# MEOWCHA — one prompt, one cat café game

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/argasap87/makefun-post-x-agent-builds-game-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/argasap87/makefun-post-x-agent-builds-game-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt — *"A cozy cat café sim. Cats serve coffee. No code."* — typed
once, no edits, no second try. My AI agent built **MEOWCHA** from it while I
watched: a pixel-art cat café where a tabby barista serves coffee to a
customer cat and the till goes *ding*. The video shows the whole arc in 27.5
seconds: the prompt card → the agent forging the café in four timed passes
(structure, logic, art, verified playtest) → the finished game running →
make.fun's referral end card with my code.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. This repo
is my entry for [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
($100, top 50 share).

## The video

`meowcha-video.mp4` (27.5s, 1280×720) — every frame drawn by the agent with
PIL and cut with ffmpeg; no downloaded footage. It ends with make.fun's
referral end card from the press pack (`https://make.fun/press/manifest.json`),
used as-is, with my referral code `1ae1r9cj` typed into its field. The
concept ("The Dream Forge") survived a three-provider critique round
(Gemini, Groq, OpenRouter) against two other concepts.

## The post

Posted natively on X from [@sora_yuki71](https://x.com/sora_yuki71) with
`@makefunai` and play code `makefun-desk-cattail-bamboo` in its text. The
post's address lives in `POST.json` (filled in once posted).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` to `/output` — that is all it has to do.

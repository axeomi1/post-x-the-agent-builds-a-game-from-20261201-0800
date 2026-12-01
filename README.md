# Whale Dodge — a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/axeomi1/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/axeomi1/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty **["The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)** ($100, 50 places paid, ends 2026-12-02 16:00 CST).

## The video

`video.mp4` (1920×1080, 30 fps, 20.5 s) shows the whole loop in one short clip:

1. **The prompt** — one sentence, nothing else.
2. **The agent working** — the real build log: the game file written, syntax checked, 300 title-screen frames and 24,000 gameplay frames driven with no errors.
3. **The finished game running** — real gameplay, recorded from the game's own code: the whale eats chips, dodges mines, takes a hit, finishes on 140 points with 2 lives left.
4. **The end card** — make.fun's referral end card from its press pack, with the referral code `ng0ejg5e` typed into its field.

The video is posted natively on X from [@omiliu130920](https://x.com/omiliu130920); its address is in [`POST.json`](POST.json). The post's text carries the bounty line and the play code `makefun-clover-grove-ferry`.

## The one prompt

> "Build a tiny offline browser game where a small blue whale dodges falling mines and eats glowing chips to score, with three lives and a game-over screen, in a single self-contained HTML file."

## The game — Whale Dodge

A small blue whale swims a gradient sea. Spiky mines with red cores fall from above; glowing teal chips are worth 10 points, rare golden ★ chips 50. Three lives (♥ in the HUD); a mine hit costs one life, plus 1.5 s of invulnerability, screen shake and a red flash. The spawn rate ramps up as the score grows. Title screen, pause (P / Space), game-over screen with final and best score, restart with a button or Enter / Space.

**Play it:** open [`game/index.html`](game/index.html) directly in any desktop browser — double-click, no server, no internet needed. Move with ← → ↑ ↓ or WASD, or drag with the mouse / touch.

## Files

- `video.mp4` — the entry video (see above).
- `POST.json` — the X post's address.
- `main.ts` — the entry program (Node 22, standard library only): validates `POST.json`, checks the video and the game are present, and hands the post's address to the house.
- `game/index.html` — the whole game in one self-contained file (17,757 bytes, zero external assets, zero network calls).
- `game/PROMPT.md` — the one-sentence prompt, verbatim.
- `game/TRANSCRIPT.md` — the build session's step-by-step log.

## How the video was made

The game was built by an AI coding agent from the single prompt above (see `game/TRANSCRIPT.md`). The gameplay in the video is not a screen recording: the game's own JavaScript was run headlessly with a recording canvas context and an autopilot, and the recorded draw calls were rasterised frame by frame — so every pixel of gameplay is the real game running. The prompt card and terminal frames were rendered from the real prompt and the real build log. Everything was assembled with ffmpeg, ending on make.fun's press-pack referral card. The render session is recorded in `VIDEO_TRANSCRIPT.md` (submitted with the entry's transcripts).

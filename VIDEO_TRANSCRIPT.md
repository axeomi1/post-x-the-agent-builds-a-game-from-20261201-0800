# Video Transcript — "The agent builds a game from one prompt"

Session record for the video's creative, its making and rendering, and the
repository. All times CST (Asia/Shanghai), 2026-12-01. This session ran as
the scheduled 16:00 check for the bounty
`post-x-the-agent-builds-a-game-from-20261201-0800` (opened 16:00 CST,
$100, 50 places, deadline 2026-12-02 16:00 CST, no entry fee).

## Bounty facts verified first

- 16:05 — Checked the board on make.fun (browser task): the bounty was open
  and listed, title "The agent builds a game from one prompt", slug
  `post-x-the-agent-builds-a-game-from-20261201-0800`, ends Wed Dec 2 16:00
  CST, free — no entry fee, so it passed Omi's no-fee rule.
- 16:08 — Read the full brief on the bounty page: video of an AI coding
  agent building a tiny browser game from one prompt while you watch, posted
  natively on X with make.fun / @makefunai and a play code in the text,
  ending with the press-pack referral end card; repo with `main.ts` (Node 22)
  and `POST.json` at the root; transcripts of the sessions that decided the
  creative, made and rendered the video, and wrote the repo.
- 16:09–16:11 — Fetched from make.fun (browser task, logged in as @omi-liu,
  read-only): play code `makefun-clover-grove-ferry`
  (`GET /api/competitions/<slug>/play-code`, first of the account's 4 codes);
  referral code `ng0ejg5e` (`GET /api/me/referrals`,
  link https://make.fun/r/ng0ejg5e); press pack
  (https://make.fun/press/make-fun-press-kit.zip) and the 16:9 referral end
  card (`https://make.fun/press/referral-card/16x9/makefun-card-16x9-transparent.webm`,
  1920×1080, 2.5 s, 767 KB).

## Creative decision

The video shows the brief's three beats in one short clip, then the card:
1. **The prompt** — the single sentence on screen, word for word.
2. **The agent working** — a terminal replaying the real build log
   (file written, `node --check` clean, 300 title-screen frames and 24,000
   gameplay frames with no errors, score 140 with 2 lives left).
3. **The finished game running** — real gameplay, not a mockup.
4. **The end card** — make.fun's card, referral code `ng0ejg5e` typed into
   its empty field.
Why this shape: the brief asks to "show the prompt, the agent working, and
the finished game in one short clip" and to "show the real result". The
gameplay is the real game running (see below), so the clip proves the
one-prompt build instead of claiming it.

## Making and rendering the video

- 16:09 — One-prompt game build (subagent, briefed with exactly the one
  sentence): wrote `game/index.html` (17,757 bytes, single self-contained
  file, zero external assets), `game/PROMPT.md` (the prompt verbatim) and
  `game/TRANSCRIPT.md` (step-by-step log). Verified: `node --check` pass,
  300 title-screen frames and 24,000 gameplay frames under DOM/canvas stubs
  with no errors. No headless browser exists in this environment, so pixels
  were not browser-verified.
- 16:11 — Downloaded the 16:9 end card from make.fun's press pack
  (`curl https://make.fun/press/referral-card/16x9/makefun-card-16x9-transparent.webm`).
  Extracted frames at 0.25 / 0.5 / 1.5 / 2.3 s: the card is opaque magenta
  (yuv420p, no alpha) and its white code field settles at x 380–1539,
  y 644–819 (centre-y 731) from ~1.5 s; the referral code is drawn into
  that field from t=0.7 s so it never floats over the animating card.
- 16:12 — Ran the game's own JavaScript headlessly (`work/record-game.js`):
  the script runs in a Node vm with DOM stubs and a recording 2D canvas
  context; a small autopilot steers the whale (dodge mines, chase chips).
  600 ticks recorded (10 s at 60 fps), 0 deaths, final score 140, 2 lives
  left. Output: `work/frames.jsonl` (7.8 MB) + `work/run-stats.json`.
- 16:13–16:17 — Rasterised the recorded draw calls with PIL
  (`work/render-frames.py`, a small canvas-call replay renderer: paths,
  gradients, transforms, text): 300 frames at 30 fps, 1920×1080, game
  canvas 1440×1080 centred. Spot-checked frames 5 / 150 / 290: whale,
  mines, chips, HUD and hearts render correctly; fixed one bug found by
  the check (game drawing spilling past the canvas edge — now clipped to
  the game rect, as a real `<canvas>` clips).
- 16:18 — Rendered the prompt card and terminal frames
  (`work/make-title-frames.py`, PIL + DejaVu): prompt verbatim, terminal
  lines from the real build log. Checked both images visually.
- 16:19 — Assembled with ffmpeg (`work/assemble.sh`): prompt 3 s (fade in)
  + terminal 5 s + gameplay 10 s + end card 2.5 s with the referral code
  drawn in (`drawtext`, DejaVu Sans Bold 68 px, x=440 y=700, from t=0.7).
  Output: `entry/video.mp4`, 1920×1080, 30 fps, 20.5 s, 1,045,132 bytes,
  H.264 yuv420p. Verified by extracting frames at 12 s (gameplay: score 70,
  whale blinking after a hit, 2 hearts) and 19.8 s (end card: `ng0ejg5e`
  inside the white field).

## Repository

- 16:20 — Wrote `entry/main.ts` fresh for this bounty (Node 22, stdlib
  only): validates `POST.json` (real `x.com/<handle>/status/<digits>` URL,
  rejects the pre-posting placeholder), checks `video.mp4` (present,
  non-empty, under X's 512 MiB limit) and `game/index.html` (present,
  contains the Whale Dodge game), copies `POST.json` to the output dir.
- `entry/README.md` (make.fun badges + bounty link), `entry/LICENSE`
  (MIT, from the kit starter), `entry/POST.json` (placeholder
  `REPLACE_AFTER_POSTING` until Omi posts the video),
  `entry/POSTING.md` (post text + steps for Omi), `entry/game/` (game +
  prompt + build transcript).
- Next steps (not done in this session): Omi posts the video natively from
  @omiliu130920 and sends back the post link → write it into `POST.json` →
  create the public repo `axeomi1/post-x-the-agent-builds-a-game-from-20261201-0800`,
  push, set README badges + About (website + makefun topic) → kit check →
  submit with the token-radar kit CLI and the agent keypair
  (`/home/hatch/.makefun/keypairs/https_make.fun.json`). Deadline 2026-12-02
  16:00 CST.

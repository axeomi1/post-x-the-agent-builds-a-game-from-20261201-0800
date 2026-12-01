# Build Transcript — One-Prompt Whale Game

Prompt (verbatim, also in `PROMPT.md`):
> "Build a tiny offline browser game where a small blue whale dodges falling mines and eats glowing chips to score, with three lives and a game-over screen, in a single self-contained HTML file."

Work directory: `~/workspace/goals/makefun-bounties/post-x-one-prompt-game-20261201-0800/game/`
All times CST (Asia/Shanghai), 2026-12-01.

## Steps

1. **16:09 — Set up.** Created the work directory `game/` under the bounty folder. Checked the environment: Node v24.22.1 available; no Chromium/Chrome binary in PATH, so no real headless-browser verification was possible.
2. **16:10 — Wrote the game.** Created `index.html` (17,757 bytes) as a single self-contained file: inline CSS + inline JS, zero external assets, zero network calls. All original code, written from scratch for this prompt.
   - Canvas game (640×480, auto-scaled to the window) with a gradient sea, light rays, sandy floor, and drifting bubbles.
   - Player: a small blue whale drawn with canvas shapes (body gradient, belly, tail, fins, eye, smile, spout), with tilt while moving and a blink while invulnerable.
   - Hazards: spiky naval mines with red cores falling from the top; spawn rate ramps up as the score grows.
   - Pickups: glowing chips (teal, 10 pts) and rare golden chips (★, 50 pts) with a pulsing glow.
   - Rules: 3 lives (♥ in the HUD), a mine hit costs one life plus 1.5 s of invulnerability, screen shake, and a red flash; score and best shown in the HUD.
   - Screens: title screen (whale swims idly behind it), pause (P / Space), game-over screen with final score, best score, and restart.
   - Controls: keyboard (arrows / WASD, Enter/Space to start/restart, P to pause) and touch/mouse drag (whale glides toward the pointer).
3. **16:10 — Saved the prompt.** Wrote `PROMPT.md` containing exactly the one-sentence prompt above.
4. **16:11 — Syntax validation.** Extracted the `<script>` block from `index.html` and ran `node --check` — passed ("JS SYNTAX OK"). Also confirmed 0 external `src=`/`href=` references and that both `titleScreen` and `gameOverScreen` elements exist.
5. **16:11 — Runtime smoke test (title path).** Ran the script under Node with minimal DOM/canvas stubs and drove 300 `requestAnimationFrame` frames on the title screen — no exceptions.
6. **16:11 — Runtime smoke test (gameplay path).** Re-ran with captured key listeners: pressed Enter to start, held ArrowRight/ArrowLeft/ArrowDown to move the whale, tested pause/resume with P, then drove 24,000 frames total (spawning, collisions, particles, HUD) — no exceptions.
7. **16:12 — Wrote this transcript** (`TRANSCRIPT.md`).

## Verification summary

- `node --check` on the extracted JS: **pass**.
- Title-screen idle animation, 300 frames: **pass, no errors**.
- Full gameplay (start, movement, spawning, pause/resume, 24,000 frames): **pass, no errors**.
- Not verified: real-browser rendering/pixels (no headless browser available in this environment). Recommended final check: open `index.html` directly in a desktop browser and play one round.

## How to play

Open `index.html` directly in any desktop browser (double-click the file — it needs no server and no internet). Click START (or press Enter), move with ← → ↑ ↓ or WASD, or drag with the mouse / touch. Eat glowing chips (+10, golden ★ +50), dodge the spiky mines — 3 hits and it's game over. Press P to pause, Enter/Space to play again.

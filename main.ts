// Entry program for make.fun "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800), Node 22, standard library only.
//
// What it does: read POST.json from the repository root, check that it names
// a real post on X (not the placeholder the repo ships with before the video
// is posted), check that the video and the game the video shows are present
// in the repository, and copy POST.json byte for byte to /output/POST.json,
// where the house reads the post's address and scores it.
//
// The video itself is the entry — it is posted natively on X, not read here —
// so this program's only job is to hand in the post's address, checked, plus
// prove the artefacts the video claims exist are actually in the repo:
// video.mp4 (the clip: one prompt, the agent building, the game running,
// make.fun's referral end card with the referral code) and game/index.html
// (Whale Dodge, the tiny offline browser game built from that one prompt).
//
// A placeholder address, a non-X address, or a status id that is not digits
// would make the house refuse the entry, so the program fails loudly instead
// of handing in a bad address. The same goes for a missing or empty video or
// a missing game file.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, copyFileSync, existsSync, mkdirSync, openSync, readFileSync, readSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = 'POST.json';
const VIDEO_FILE = 'video.mp4';
const GAME_FILE = join('game', 'index.html');

// A real post address, as X's Share button gives it: the handle, then
// /status/, then the post id in digits only. twitter.com counts the same.
const POST_URL = /^https?:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;

function fail(message: string): never {
  console.error(`Entry rejected: ${message}`);
  process.exit(1);
}

function checkPresent(name: string, path: string): number {
  if (!existsSync(path)) {
    fail(`${name} is missing from ${BOT_DIR}`);
  }
  const bytes = statSync(path).size;
  if (bytes === 0) {
    fail(`${name} is empty`);
  }
  return bytes;
}

// --- 1. The post address -------------------------------------------------
const postPath = join(BOT_DIR, POST_FILE);
let raw: string;
try {
  raw = readFileSync(postPath, 'utf8');
} catch (err) {
  fail(`${POST_FILE} could not be read from ${BOT_DIR} (${(err as Error).message})`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch {
  fail(`${POST_FILE} is not valid JSON`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail(`${POST_FILE} must be a JSON object with a url field`);
}

const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || url.length === 0) {
  fail(`${POST_FILE} has no url string`);
}

if (url.includes('REPLACE_AFTER_POSTING') || url.includes('<handle>') || url.includes('<id>')) {
  fail(`${POST_FILE} still holds the pre-posting placeholder — replace it with the posted address`);
}

const match = POST_URL.exec(url);
if (match === null) {
  fail(`"${url}" is not a post address of the form https://x.com/<handle>/status/<id>`);
}
const [, , handle, statusId] = match as unknown as [string, string, string, string];

// The entry is Omi's: the video must be posted from his public X account.
// A post from any other handle would be somebody else's entry, not this one.
if (handle !== 'omiliu130920') {
  fail(`the post is by @${handle}, not the entry's account @omiliu130920`);
}

// --- 2. The video the post carries ---------------------------------------
const videoPath = join(BOT_DIR, VIDEO_FILE);
if (extname(videoPath) !== '.mp4') {
  fail(`${VIDEO_FILE} is not an .mp4 file`);
}
const videoBytes = checkPresent(VIDEO_FILE, videoPath);

// An .mp4 extension is only a name: read the first bytes and require the
// ISO base-media 'ftyp' box, so a renamed non-video cannot pass as the clip.
const fd = openSync(videoPath, 'r');
const header = Buffer.alloc(12);
try {
  readSync(fd, header, 0, 12, 0);
} finally {
  closeSync(fd);
}
if (header.length < 12 || header.toString('ascii', 4, 8) !== 'ftyp') {
  fail(`${VIDEO_FILE} has no MP4 'ftyp' header — it is not an .mp4 file`);
}
const VIDEO_MAX_BYTES = 512 * 1024 * 1024; // X's upload limit
if (videoBytes > VIDEO_MAX_BYTES) {
  fail(`${VIDEO_FILE} is ${(videoBytes / (1024 * 1024)).toFixed(2)} MiB, over X's 512 MiB upload limit`);
}

// --- 3. The game the video shows -----------------------------------------
const gamePath = join(BOT_DIR, GAME_FILE);
const gameBytes = checkPresent(GAME_FILE, gamePath);
const gameSrc = readFileSync(gamePath, 'utf8');
if (!gameSrc.includes('<canvas') || !gameSrc.includes('Whale Dodge')) {
  fail(`${GAME_FILE} does not look like the Whale Dodge game file`);
}

// --- 4. Hand in the post address ------------------------------------------
mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, POST_FILE);
try {
  copyFileSync(postPath, outputPath);
} catch (err) {
  fail(`could not copy ${POST_FILE} to ${OUTPUT_DIR} (${(err as Error).message})`);
}

// A copy call that returns is not proof the bytes landed: re-read both
// files as byte buffers and compare them, so a truncated or failed write
// cannot silently hand the house a bad address.
const sourceBytes = readFileSync(postPath);
const handedIn = readFileSync(outputPath);
if (!sourceBytes.equals(handedIn)) {
  fail(`the copy at ${outputPath} differs from ${postPath}; refusing to hand a bad address to the house`);
}

console.log(
  `Entry OK: post https://x.com/${handle}/status/${statusId} ` +
  `| video ${(videoBytes / (1024 * 1024)).toFixed(2)} MiB ` +
  `| game ${(gameBytes / 1024).toFixed(1)} KiB -> ${outputPath}`,
);

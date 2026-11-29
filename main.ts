// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// The entry is the X post itself, not this program: my agent made a 9-second
// vertical video about the final seconds before a contest closes (a giant
// countdown 9 down to LOCKED, then make.fun's referral end card carrying the
// referral code e182s7fp), and the video is posted natively on X from a public
// account with make.fun / @makefunai and the play code in the post's text.
// POST.json at the repository root names that post's address, and all this
// program has to do is copy POST.json into /output, where the gate reads it.
// The house reads the post's views and interactions from X itself; nothing
// this program writes about the post is scored.
//
// In turn 1 POST.json still holds the starter placeholder (the post goes up
// only when ipal posts the video from his own X account); turn 2 replaces it
// with the real post address before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Confirm the copy is a readable JSON object naming an X post address, so a
// broken POST.json fails loudly here instead of silently passing the gate a
// file it cannot read. This check writes nothing to /output.
const copiedPath = join(OUTPUT_DIR, 'POST.json');
const copied = JSON.parse(readFileSync(copiedPath, 'utf8')) as unknown;
if (typeof copied !== 'object' || copied === null || typeof (copied as { url?: unknown }).url !== 'string') {
  console.error('POST.json is not a JSON object with a string url field');
  process.exit(1);
}
// Turn 2 replaces the placeholder url with the real post address; the log
// below then names the post this entry hands in, and its byte size proves
// the copy is whole (the gate caps POST.json at 16384 bytes).
console.log(`POST.json copied to ${OUTPUT_DIR} (${statSync(copiedPath).size} bytes): ${(copied as { url: string }).url}`);

// One-Line Laugh-Off entry for make.fun (u-kangdanker-the-one-line-laugh-off-2ad8b2c9).
// Writes exactly one original joke line to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no file reads.
// The same bytes are written on every run, so the two grader runs match.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the narrator gives his dead goldfish a full eulogy on Sunday;
// by Tuesday his mum has swapped in an identical replacement named Barry.
// Beat 1 sets a dark-but-warm scene, beat 2 reframes it as a cover-up,
// and the last clause twists it into an absurd comparison — the fish as a
// cheap subscription that auto-renews. One specific number (£3.99), one
// named thing (Barry), two concrete times (Sunday, Tuesday); the narrator
// is the butt of the joke.
const JOKE =
  "I buried my goldfish on Sunday, gave a full eulogy, and by Tuesday my mum replaced him with an identical one named Barry, like he was a £3.99 subscription I forgot to cancel.";

// Fail loudly instead of writing an entry the gate would reject.
// No trailing newline: the file holds exactly the joke text, so its
// character count is the joke's character count.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-200 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

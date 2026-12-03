// The Worst Excuse for Replying "k" to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Someone poured their heart into three paragraphs. You replied: k.
// This program writes the funniest one-line excuse for that reply to
// /output/entry.txt. The joke is built in two beats, the way a punchline
// wants to be told: a respectable setup (therapy advice, of all things)
// that collapses into an absurdly small payoff (one letter).
//
// The excuse itself is a single fixed line: the program does not roll dice
// or fetch anything, so every run writes exactly the same text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The setup: a sensible, even admirable piece of advice.
const SETUP =
  "My therapist said to match my replies to my emotional capacity,";

// The twist: after three whole paragraphs of feeling, the capacity
// turns out to be exactly one letter long.
const PUNCHLINE = "and after three paragraphs, that capacity is exactly one letter.";

function buildExcuse(): string {
  return `${SETUP} ${PUNCHLINE}`;
}

// The gate the sealed scorer applies: /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space, on a single line.
// Check it here so a bad line fails loudly instead of silently losing.
function validateExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse is empty or only white space");
  }
  if (text.length > 280) {
    throw new Error(`excuse is ${text.length} characters, over the 280 cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
}

function main(): void {
  const excuse = buildExcuse();
  validateExcuse(excuse);

  // The grader mounts /output for us; MAKEFUN_OUTPUT_DIR only exists so
  // the entry can be run and checked locally without that mount.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");

  console.log(`wrote ${excuse.length}-character excuse to ${outDir}/entry.txt`);
}

main();

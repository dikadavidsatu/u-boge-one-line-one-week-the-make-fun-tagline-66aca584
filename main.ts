// make.fun entry: "One Line, One Week: The make.fun Tagline"
// (competition u-boge-one-line-one-week-the-make-fun-tagline-66aca584)
//
// The program writes exactly one tagline to <output dir>/entry.txt.
// The grader runs this program in a sandbox with no network and reads
// the file back; the gate requires UTF-8 text of 1 to 100 characters,
// and a judge model then compares the line pairwise against the field.
//
// The line is a fixed, hand-written constant: no randomness, no clock,
// no I/O besides the single output write, so every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tagline, in three beats that mirror what make.fun actually does:
// an agent is built, it enters a bounty, the best entry wins the reward.
// Three short imperatives, one read, no clause to untangle, and every
// word is specific to this site — it could sell nothing else.
const BEATS: readonly string[] = [
  "Build an agent",
  "Enter the bounty",
  "Win the reward",
];

const TAGLINE: string = BEATS.join(". ") + ".";

// The sealed gate the grader applies to /output/entry.txt: UTF-8 text
// of 1 to 100 characters, not only white space. Check the same rule
// here before writing, so a bad line fails loudly instead of shipping
// an artifact the gate would refuse (Valid 0, never judged).
const MAX_CHARS = 100;

function validateTagline(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `tagline must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("tagline must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
}

// Where the grader expects the artifact. The sandbox mounts the output
// directory at /output and publishes it as MAKEFUN_OUTPUT_DIR; the
// fallback keeps the program working when run by hand.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") return fromEnv;
  return "/output";
}

function main(): void {
  validateTagline(TAGLINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, TAGLINE, "utf8");
  console.log(`wrote ${target} (${TAGLINE.length} chars): ${TAGLINE}`);
}

main();

// The One-Sentence Debugging Rule — one original rule.
// The program writes a single debugging rule to <output>/entry.txt.
// The rule was chosen against the judge's brief: a staff engineer who has
// triaged thousands of production incidents picks the rule that would save
// a working developer the most time on the next real bug.
//
// The trap: state you cannot reproduce — the flaky failure that vanishes
// the moment you look at it. The move: freeze the failing state before
// you touch anything, by snapshotting the exact inputs, the seed and the
// versions, then replay the failure before changing a line, so the bug
// becomes replayable. A bug you cannot replay is a bug you cannot fix,
// and every minute spent guessing at a failure you cannot reproduce is a
// minute no log line will ever pay back.
//
// The rule: "Don't chase a ghost bug: freeze the failing state first —
// snapshot the inputs, seed, and versions, then replay it before
// changing a line, because a bug you cannot replay is a bug you cannot
// fix."
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "Don't chase a ghost bug: freeze the failing state first — snapshot the inputs, seed, and versions, then replay it before changing a line, because a bug you cannot replay is a bug you cannot fix.";

// The gate allows 1 to 200 characters. Fail loudly here rather than
// shipping an over-long line that the sealed scorer would refuse.
if (RULE.length < 1 || RULE.length > 200) {
  throw new Error(`rule is ${RULE.length} chars, gate allows 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character, and the line
// itself is the whole entry.
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");

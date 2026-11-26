// SPDX-License-Identifier: MIT
// Texts From Your Future Self — make.fun entry
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line is assembled from parts so the joke's structure is visible:
// the greeting, the good news, then the turn — the bad news is the punchline,
// because it hands the glory to "future you" while leaving the work to "present you".
const GREETING = "Future you here.";
const GOOD_NEWS = "We did it — we finally became the person we always wanted to be.";
const BAD_NEWS = "Bad news: present you still has to do all the work.";
const SHRUG = "No pressure.";

const ENTRY = [GREETING, GOOD_NEWS, BAD_NEWS, SHRUG].join(" ");

// Guard: the bounty gate requires the entry line to be 1–200 characters.
// Fail loudly instead of silently writing a line the gate will reject.
const entryLength = [...ENTRY].length;
if (entryLength < 1 || entryLength > 200) {
  console.error(`Entry line is ${entryLength} characters — must be 1–200.`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);

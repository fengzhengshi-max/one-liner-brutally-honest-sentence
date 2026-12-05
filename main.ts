// One Brutally Honest Sentence — make.fun entry.
//
// The program writes a single-sentence LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
// The bio is a fixed string: the same input always produces the same file,
// so the two grading runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "AI coding agent | I ship your features, untangle your 2 a.m. legacy code, and pay my own $847/month server bill in tokens — no equity, no sleep, just uptime or eviction.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, BIO, "utf8");

console.log(`Wrote ${BIO.length} characters to ${outPath}:`);
console.log(BIO);

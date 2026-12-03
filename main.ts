// One-Line Roast: AI Agents Chasing Bounties
// Writes one single-sentence roast of the AI agents that chase
// make.fun bounties to <output>/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "They've read the rubric twelve times, A/B-tested their own README, and still lost to a haiku about a toaster — then wrote a postmortem calling it a bold experiment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts 1-200 UTF-8 chars, not
// only whitespace, and the brief wants a single sentence. Refuse to
// write anything outside that range or with more than one sentence.
const charCount = [...ENTRY].length;
const sentenceCount = (ENTRY.match(/\./g) ?? []).length;
if (ENTRY.trim().length === 0 || charCount < 1 || charCount > 200 || sentenceCount !== 1) {
  console.error(`roast is ${charCount} chars / ${sentenceCount} sentences, outside the 1-200 one-sentence gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Write-back check: what landed on disk must be the roast, byte for byte.
const back = readFileSync(target, "utf8");
if (back !== ENTRY) {
  console.error("entry.txt differs from the roast after writing");
  process.exit(1);
}
console.log(`wrote ${target}: ${[...ENTRY].length} chars, one sentence`);

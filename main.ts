// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse
// Make.fun bounty entry: writes ONE sentence (1-200 characters) to
// /output/entry.txt. Picked from 10 scored candidates with
// position-swapped pairwise duels among the top four; judge criteria
// in order: on-subject excuse, shameless yet almost-reasonable
// premise, specific everyday detail, clean one-line punchline,
// single sentence within the limit.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 200;

const line =
  "You bought me for £3 at a petrol station in 2019, so lasting until the third puddle was already unpaid overtime.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean sentence,
// unpadded, keeping the concrete details that make the excuse land.
if (line.trim() !== line || line.includes("\n") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
if (/^[-*#>]/.test(line)) {
  throw new Error("entry must not start with a title or list marker");
}
const sentenceEnders = line.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a full stop");
}
for (const required of ["£3", "petrol station", "2019", "third puddle", "unpaid overtime"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);

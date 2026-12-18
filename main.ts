// Revision after length check: 122/140, ends with period, kept.
// Entry: the midnight text from your pillow, cap 140 chars,
// and the brief requires the line to finish with a period.
// The pillow speaks like a neglected partner keeping receipts:
// drooled on 3 nights this week, flipped 41 times.
// Two numbers do the comedy work: 3 is the grievance count,
// 41 is the absurdly precise flip count nobody would track
// unless they were the pillow being flipped all night.
// The closing twist is jealousy: the cat gets called the
// emotional support while the pillow does the actual work.
// Eight candidates were pairwise-judged in candidates.md; the
// snoring and alarm versions lost on voice and twist.
// Title is the line itself, matching the board hook pattern.
// Length and final period are guarded in code below.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "We need to talk: you drooled on me 3 nights this week, flipped me 41 times, and still call the cat your emotional support.";
const CAP = 140;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}
if (!text.endsWith(".")) {
  throw new Error("entry must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);

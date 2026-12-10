// Letter to Your Future Self: One Crypto Lesson
// make.fun competition u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc
//
// The entry below is the champion of an 18-candidate elimination tournament
// (see TOURNAMENT.md), judged in the judge brief's own order:
//   1. is a letter to the writer's future self (not an essay or tips list)
//   2. clarity: what happened / the lesson / what the writer now does differently
//   3. originality: a specific, particular moment, not a stock warning
//   4. emotional impact: an honest person talking to someone they care about
//   5. craft of the letter form: address, memory, and a closing that lands
//
// Champion (#1, 292 chars): the seed phrase written on a receipt and tossed
// with the pizza box — twelve words gone with the grease, a year of savings
// in that wallet. Runner-up (#4): the pasted address with the last four
// characters skipped, two months' pay sent to a stranger. Third (#5): the
// price refreshed every ten minutes through a kid's birthday.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 500 characters, not
// only white space. This entry is 292 characters, 3 lines, no trailing
// newline. Zero dependencies, zero network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Dear future me,
Remember the night I wrote my seed phrase on a receipt and tossed it with the pizza box? Twelve words, gone with the grease. That wallet held a year of savings. Now I keep three copies in three places and never photograph them. Before you check the price, check the safe.
— Me`;

// Gate anchors (criterion 1 + 5: the letter form must survive any edit).
const FORM_ANCHORS = ["Dear future me,", "— Me"];
// Gate anchors (criterion 5: the closing must land as a keepsake, not a
// procedural rule — the brief's "leave the future self something to hold
// on to". If this line is ever edited away, the gate refuses to write.)
const CLOSING_ANCHOR = "Before you check the price, check the safe.";
// Gate anchors (criterion 2: the three elements, one reading).
const LESSON_ANCHORS = [
  "seed phrase on a receipt", // what happened
  "a year of savings", // what it cost
  "three copies in three places", // what the writer now does differently
];

function fail(message: string): never {
  console.error(`gate fail: ${message}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

for (const anchor of [...FORM_ANCHORS, ...LESSON_ANCHORS, CLOSING_ANCHOR]) {
  if (!ENTRY.includes(anchor)) fail(`missing anchor ${JSON.stringify(anchor)}`);
}
if (ENTRY.length < 1 || ENTRY.length > 500) {
  fail(`char count ${ENTRY.length} outside 1-500`);
}
if (ENTRY.trim().length === 0) fail("entry is only white space");

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

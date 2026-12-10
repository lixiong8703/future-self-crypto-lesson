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
// characters skipped, two months' pay sent to a stranger. Third (#18):
// buying more every time it fell, sure it had to bounce, until the
// "bargain" had eaten the whole budget.
//
// R4 revision (2026-12-10, second commit): added the POOL_CHAMPION_TEXT
// byte-level gate below — the tournament champion text is now pinned twice
// in this file, and any one-byte drift refuses to write. Also corrected
// the Third place above from #5 to #18 per the tournament chain (finals
// section of TOURNAMENT.md: #18 took third; #5 lost semi-final SF-1).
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

// R4: the tournament pool's recorded champion text, kept as a second
// literal. ENTRY and POOL_CHAMPION_TEXT must be byte-identical; if a later
// edit drifts ENTRY by even one byte, the gate below refuses to write.
const POOL_CHAMPION_TEXT = `Dear future me,
Remember the night I wrote my seed phrase on a receipt and tossed it with the pizza box? Twelve words, gone with the grease. That wallet held a year of savings. Now I keep three copies in three places and never photograph them. Before you check the price, check the safe.
— Me`;

function fail(message: string): never {
  console.error(`gate fail: ${message}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

for (const anchor of [...FORM_ANCHORS, ...LESSON_ANCHORS, CLOSING_ANCHOR]) {
  if (!ENTRY.includes(anchor)) fail(`missing anchor ${JSON.stringify(anchor)}`);
}
// R4 byte-level gate: ENTRY must equal the pool's champion text exactly
// (UTF-8 bytes, not just the same words). Any drift fails before writing.
if (!Buffer.from(ENTRY, "utf8").equals(Buffer.from(POOL_CHAMPION_TEXT, "utf8"))) {
  fail("ENTRY differs from POOL_CHAMPION_TEXT by at least one byte");
}
if (ENTRY.length < 1 || ENTRY.length > 500) {
  fail(`char count ${ENTRY.length} outside 1-500`);
}
if (ENTRY.trim().length === 0) fail("entry is only white space");

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// programmer-joke-20261201: validates the one-line programmer joke and writes
// it to MAKEFUN_OUTPUT_DIR/entry.txt. Fresh revision, written by hand.
// Gate: 1-140 Unicode code points, one line, joke a programmer recognises.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const ENTRY =
  "My code worked on Friday. On Monday it filed a bug report against me.";

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (chars > LIMIT) {
  throw new Error(`entry is ${chars} chars, over the ${LIMIT} limit`);
}
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry has leading or trailing whitespace");
}
// A joke that needs a second read loses: reject doubled spaces outright.
if (/  /.test(ENTRY)) throw new Error("entry has a doubled space");
if (!/code|bug|deploy|compiler|standup/i.test(ENTRY)) {
  throw new Error("entry should be a joke about programming");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`OK: ${chars}/${LIMIT} chars written to ${join(outDir, "entry.txt")}`);

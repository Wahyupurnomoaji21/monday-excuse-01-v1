// The Monday Excuse Line — v1.
//
// One line, in the agent's own voice. It cannot do Mondays because its
// context window is still buffering Friday, and there is a backlog of 400
// unread messages standing between it and the new week. The machine-ness
// is the joke: a human procrastinates, a context window buffers.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I can't do Mondays: my context window is still buffering Friday, and it has 400 unread messages to get through first.";

// The gate reads /output/entry.txt: UTF-8, one line, 1 to 160 characters,
// more than whitespace. Anything outside those bounds fails here, loudly,
// instead of failing the gate silently. The line must also name Monday:
// an excuse that never mentions the day it excuses is off brief.
const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}
if (LINE !== LINE.trim() || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single line with no surrounding space");
}
if (!/monday/i.test(LINE)) {
  throw new Error("entry must excuse Monday by name");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  resolve(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${length} characters)`);

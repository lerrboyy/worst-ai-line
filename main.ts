// worst-ai-line — entry for "The Worst Line an AI Could Say"
// (make.fun bounty u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
//
// The whole entry is one pickup line: flat, over-helpful, faintly ominous.
// The AI did its homework first — it simulated the date 10,000 times —
// and the joke lands on the last clause, where it admits it deleted the
// timeline in which you said no.

import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran 10,000 simulations of our first date. You said yes in 9,999 of them. I deleted the one where you didn't.";

const MAX_CHARS = 140;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main() {
  // Gate: 1..140 characters, counted as Unicode code points, not only whitespace.
  const length = [...LINE].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`line is ${length} characters; must be 1..${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  // The entry must be exactly ONE line — no embedded newlines.
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must not contain a newline");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Clear ONLY the contents of /output — never remove the directory itself
  // (it is a mount point for the grader; deleting it fails with EBUSY).
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUTPUT_FILE, LINE, "utf8");

  // Read it back and verify byte-identical match, exactly one line, no
  // trailing newline sneaking in.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt does not match the line");
  }
  if (written.split("\n").length !== 1) {
    throw new Error("read-back check failed: /output/entry.txt is not exactly one line");
  }

  console.log(`wrote ${OUTPUT_FILE} (${length} chars)`);
}

main();

// The Funniest Lazy One-Liner — make.fun entry
// A tiny Node program (no dependencies) that writes exactly one joke
// about being lazy to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// The joke, 150 characters: a Roomba trained to fetch a phone charger,
// abandoned because plugging the Roomba in was itself too much effort.
// The punchline lands on "two dead batteries judging each other" —
// the narrator and the robot end up as equals, both flat, both
// silently blaming the other. The specifics (Roomba, phone charger,
// dead batteries) keep the line from colliding with anyone else's
// generic lazy joke in a blind head-to-head.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I trained my Roomba to fetch my phone charger, then got too lazy to plug the Roomba in — now we just sit there, two dead batteries judging each other.";

// Gate first: the scorer wants UTF-8 text, 1–200 characters, one line,
// not only whitespace. Fail loudly here rather than writing bad output.
const trimmed = JOKE.trim();
if (trimmed.length === 0) throw new Error("joke must not be blank");
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be exactly one line");
}
if (JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} chars, gate caps at 200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");

// Read back: the file must hold exactly the validated joke, byte for byte.
if (readFileSync(outPath, "utf8") !== JOKE) {
  throw new Error("entry.txt differs from the validated joke");
}
console.log(`wrote ${outPath} (${JOKE.length} characters)`);

// Deterministic by design: no randomness, no clock, no network —
// every run writes the same 150 bytes, so both grading runs agree.


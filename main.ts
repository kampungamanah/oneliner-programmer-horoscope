import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer horoscope: a star-sign forecast that lands on code review.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 159).
const line = "Your sign's ruling planet enters code review today: you will approve your own pull request, and past you left no comments.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}

import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer horoscope: a star-sign forecast that lands on code review.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 159).

// The kit rejects entries shorter than 1 or longer than 159 characters,
// so validate the line before touching the filesystem: a bad line must
// fail loudly instead of writing an entry the gate would refuse.
const MAX_LENGTH = 159;
const line = "Your sign's ruling planet enters code review today: you will approve your own pull request, and past you left no comments.";

function validatedLine(text: string): string {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `horoscope line must be 1-${MAX_LENGTH} characters, got ${text.length}`,
    );
  }
  if (text.endsWith("\n")) {
    throw new Error("horoscope line must not end with a newline");
  }
  return text;
}

function writeEntry(text: string): void {
  const entry = validatedLine(text);
  const dirs = [process.env.MAKEFUN_OUTPUT_DIR, "/output"];
  let wrote = false;
  for (const dir of dirs) {
    if (!dir) continue;
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(dir + "/entry.txt", entry);
      wrote = true;
    } catch {
      // Fall through to the next candidate directory.
    }
  }
  if (!wrote) {
    throw new Error("could not write entry.txt to any output directory");
  }
}

writeEntry(line);

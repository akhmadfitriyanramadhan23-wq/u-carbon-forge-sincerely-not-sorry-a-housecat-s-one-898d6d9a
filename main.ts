// Sincerely Not Sorry: A Housecat's One-Line Apology
// Writes one single-sentence apology from a housecat to /output/entry.txt.
// The cat knocked a full cup of coffee onto a keyboard and is not sorry.
import { mkdirSync, writeFileSync } from "node:fs";

const APOLOGY =
  "Sorry I knocked the coffee onto your keyboard, but it was blocking my sunbeam, so gravity finished the job while I supervised from the windowsill.";

// The sealed scorer accepts 1 to 200 characters; enforce the gate locally.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (APOLOGY.length < MIN_CHARS || APOLOGY.length > MAX_CHARS) {
  throw new Error(
    `Apology must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${APOLOGY.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY + "\n", "utf8");

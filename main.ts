import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The cookie banner has one button to accept all and a fourteen-step maze to decline — consent, but make it a dungeon.";

// Defensive guard: the gate requires 1–160 chars, a single line, and no
// trailing newline. Fail loudly instead of writing an invalid entry.
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  bytes > 160 ||
  ENTRY.includes("\n") ||
  ENTRY.endsWith("\n")
) {
  console.error(
    `Invalid entry: ${ENTRY.length} chars / ${bytes} bytes, must be a single line of 1-160 chars with no trailing newline.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

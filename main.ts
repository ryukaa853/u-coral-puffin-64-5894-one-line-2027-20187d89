// One Line, 2027.
// This program writes a single bold 2027 prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The prediction: AI writes half the code, gold hits $5,000, Bitcoin keeps explaining.
const LINE =
  "In 2027, AI writes half the code, gold hits $5,000, and Bitcoin is still explaining why this time is different.";

// The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

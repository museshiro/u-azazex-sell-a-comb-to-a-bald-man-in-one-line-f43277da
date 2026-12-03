// Sell a Comb to a Bald Man in One Line — entry program.
// Writes one sales line (max 199 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Flashlight, $6, batteries included — for the nights your glow calls in sick.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Verify what was actually written: byte-for-byte the validated line.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}
if (written.length < 1 || written.length > 199) {
  throw new Error(`verification failed: entry is ${written.length} characters`);
}

try {
  writeFileSync("./entry.txt", LINE, "utf8");
} catch {
  // Best-effort local copy only; /output is the graded artifact.
}

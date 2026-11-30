// One Funny Line — writes a single original one-liner to /output/entry.txt.
// The line must be 1-200 UTF-8 characters, non-blank, and stand on its own.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I asked an AI for dating advice. It matched me with my laptop.";

// Gate check, mirroring the sealed scorer: 1-200 UTF-8 characters, not
// only whitespace, a single line. Fail loudly instead of writing bad output.
const bytes = Buffer.byteLength(LINE, "utf8");
if (LINE.trim().length === 0) throw new Error("entry is blank");
if (bytes < 1 || bytes > 200) throw new Error(`entry is ${bytes} bytes, must be 1-200`);
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);

// One Line to Your Younger Self — make.fun entry by xxstealz
// Writes the single line to /output/entry.txt (no network, no input).

const LINE =
  "Stop waiting to feel ready. You will never feel ready, and the thing you keep postponing is the thing that saves you.";

// Gate (RULES.txt): UTF-8 text, 1–200 characters, not only whitespace,
// exactly one line, no trailing newline.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  if (!text.trim()) throw new Error("line must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const { mkdirSync, writeFileSync, readFileSync } = await import("node:fs");
const { join } = await import("node:path");

validate(LINE);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read back and confirm the file holds exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("round-trip mismatch");
console.log(`wrote ${[...LINE].length} characters to ${outPath}`);

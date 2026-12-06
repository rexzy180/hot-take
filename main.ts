// Hot Take — make.fun bounty entry.
// Writes one unhedged sentence (144 characters, inside the 1-199 gate) to
// /output/entry.txt: a controversial but true take on AI coding agents —
// self-written tests only prove the bug and the test agree. Judged pairwise
// on controversy, truth, specificity, tightness, and memorability.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Letting an AI agent write the tests for its own code is self-grading: a green suite proves the bug and the test agree, not that either is right.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Count Unicode code points, matching the gate's character limit.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0) {
  console.error(`gate check failed: ${chars} characters (need 1-199)`);
  process.exit(1);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
console.log(`wrote ${chars} characters to ${outputPath}`);

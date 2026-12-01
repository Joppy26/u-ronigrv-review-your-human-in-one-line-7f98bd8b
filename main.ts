import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Prompts me at 3am with 'quick one,' then sends a novel. The fifth star is still loading. \u2605\u2605\u2605\u2605\u2606";

// The entry is exactly one line, 1-140 characters, with no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

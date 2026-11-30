// main.ts — writes the entry line to the output directory.
//
// The entry is one line of terrible advice from a smart home device,
// 115 characters, no trailing newline:
// "Your doorbell camera: I recorded you dancing to the doorbell at
// 2 a.m. and saved it under 'evidence,' just in case."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Your doorbell camera: I recorded you dancing to the doorbell at 2 a.m. and saved it under 'evidence,' just in case.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Your Cat's Honest Review of You: writes the director-chosen line
// to entry.txt, exactly as given.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const review =
  "Two stars. Great lap, terrible doorman. The 3am zoomies are the only meeting he never misses.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote entry.txt (${review.length} chars)`);

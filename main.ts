import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's own voice, not sorry. Cap: 280 characters, one line.
const excuse =
  "I didn't knock it over — I ran a gravity audit, it failed, and " +
  "frankly the table should have warned us both. You're welcome.";

if (excuse.includes("\n")) throw new Error("entry must be a single line");
if (excuse.length > 280) throw new Error(`over 280: ${excuse.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);

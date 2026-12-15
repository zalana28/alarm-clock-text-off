// The 5 A.M. Alarm Clock Text-Off — make.fun entry.
// Writes exactly one line to /output/entry.txt (OUTPUT_DIR overrides the
// directory for local verification; the harness uses the default).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text: string =
  "It's 5 A.M.; the sun hasn't even committed yet, but last night you volunteered us both for this.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");

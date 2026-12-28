import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Running late: my alarm rang inside yesterday's jeans, my cat claimed the jeans, and Monday won't release me until I pay her in tuna.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.MAKEFUN_BOT_DIR
    ? join(process.env.MAKEFUN_BOT_DIR, "output")
    : "/output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (!/\S/.test(entry)) throw new Error("entry must not be only whitespace");
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

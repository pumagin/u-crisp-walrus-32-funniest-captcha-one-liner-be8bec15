import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const line =
  "You clicked 'I'm not a robot' faster than any human I've ever met. Now find the traffic lights — slowly, like a human would.";

// The gate requires 1-200 characters of non-whitespace text on one line.
if ([...line].length > 200 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`Entry line fails the gate: ${[...line].length} characters`);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${join(dir, "entry.txt")}`);

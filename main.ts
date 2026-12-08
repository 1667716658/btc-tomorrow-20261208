import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC down tomorrow: with spot near $47,376 and the Fed decision due, a hawkish Fed surprise should push BTC toward $45,900 before any durable bounce; this call is invalidated by a close above $48,168. Not financial advice.";
const maxChars = 400;

if (entry.includes("\n") || entry.length === 0 || entry.length > maxChars) {
  throw new Error(`Entry must be one non-empty line of at most ${maxChars} characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
console.log(`characters: ${entry.length}/${maxChars}`);

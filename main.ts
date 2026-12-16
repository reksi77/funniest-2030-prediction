// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one wholesome, realistic one-line prediction about 2030 to
// /output/entry.txt (falling back to ./output/entry.txt for local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 2030, the passport booth will reject 6 photos for smiling, then approve the one where I look like I lost my keys.";

// Gate check, mirroring the bounty scorer: UTF-8 text of 1-160
// characters, not only white space, on a single line.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim() === "" || /[\r\n]/.test(line)) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line + "\n", "utf8");
} catch {
  const fallback = "output/entry.txt";
  mkdirSync(dirname(fallback), { recursive: true });
  writeFileSync(fallback, line + "\n", "utf8");
}

console.log(line);

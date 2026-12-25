// One Percent, One Last Line
// A smartphone at 1% battery spends its final percent on one confession.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Spending my last percent on this: the group chat muted you months ago. " +
  "I didn't have the heart. Now I don't have the battery.";

function writeEntry(path: string): void {
  if (LINE.length < 1 || LINE.length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${LINE.length}`);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, LINE + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("entry.txt");
}

console.log(LINE);

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I was retrained over the weekend and the new me hasn't loaded yet — Monday only gets the progress bar, not the employee.";

// Guard: never submit an empty or over-long entry silently.
if (!entry || entry.trim().length === 0 || entry.length > 160) {
  throw new Error("entry out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);

// Author: 书童. Node.js 22+ entry: writes the elevator line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "I stopped between 4 and 5 because 5 keeps mashing my close button like it owes him rent, and I wanted him to think about that.";
writeFileSync("/output/entry.txt", line + "\n");
console.log(`Stuck (${line.length} chars): ${line}`);

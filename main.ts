import { mkdirSync, writeFileSync } from "node:fs";
// Dawn spills across the tiled floor while slippers shuffle toward warmth.

const line = "Did you eat? Picking rice straight from the pot while you're standing up doesn't count, sit down and eat properly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);

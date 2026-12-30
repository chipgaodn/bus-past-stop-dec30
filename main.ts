// The bus explains itself: one sentence, spoken by the bus that sailed past.
import { mkdirSync, writeFileSync } from "node:fs";

// Tightened: the triple-pressed button is the culprit, pride is the punchline.
const line =
  "I saw you waving, but the man in the wet coat had already pressed my stop button three times for the next corner, and stopping twice in one block felt like admitting I have feelings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);

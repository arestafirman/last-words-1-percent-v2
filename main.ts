import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone at 1% battery: it spends its final electron
// approving a coffee, then has nothing left to say.
const lastWords =
  "1%. I just approved your £4.20 coffee with my last electron — the barista has your change, and I have nothing left.";

// The gate allows 1–200 characters, one line, no trailing newline.
if (lastWords.length < 1 || lastWords.length > 200 || lastWords.includes("\n")) {
  throw new Error("entry out of gate bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");

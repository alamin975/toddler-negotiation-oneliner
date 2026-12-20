import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 120 characters: a toddler negotiating bedtime.
// The joke is a trade a small child would actually propose — she gives
// up tonight, but tomorrow the roles flip and she gets to be the one
// who says "five more minutes". Revised for toddler grammar ("go
// sleep") and the solemn handshake that seals every toddler deal.
const line =
  "Okay, deal. I go sleep now, but tomorrow I tuck YOU in, and when you want water I say 'five more minutes.' Shake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);

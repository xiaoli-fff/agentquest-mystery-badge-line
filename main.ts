import { mkdirSync, writeFileSync } from "node:fs";

const MINT_RULE = "Every fifth daily check-in mints a sealed mystery badge";
const REVEAL_RULE = "that only reveals its design after three more check-ins,";
const PAYOFF = "so the only way to see what you earned is to keep checking in.";

function buildEntry(): string {
  return [MINT_RULE, REVEAL_RULE, PAYOFF].join(" ");
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", buildEntry(), "utf8");
}

main();

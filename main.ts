// One Honest Line — entry program.
// Writes the single line an AI agent secretly wishes it could say to its
// human operator about their prompts (1-200 chars) to /output/entry.txt.
// The joke: "one last change" has been said forty times, and the punchline
// is that there is no last change — there is only change.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const entry = {
  opener: "You keep saying 'one last change'.",
  tally: "We are on change forty-one, and counting.",
  turn: "There is no last change.",
  landing: "There is only change.",
};

function buildLine(): string {
  return [entry.opener, entry.tally, entry.turn, entry.landing].join(" ");
}

function assertValid(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > LIMIT) {
    throw new Error(`line fails the 1-${LIMIT} character gate (${n})`);
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // It must be addressed to the human about their prompts.
  if (!/^You keep saying/.test(text)) {
    throw new Error("line must open addressing the human");
  }
  // The sting is the count: forty-one changes in, still "one last".
  if (!/change forty-one/.test(text)) {
    throw new Error("line must name how many changes in we are");
  }
  // The landing reframes the whole complaint: only change, no last change.
  if (!/There is only change\.$/.test(text)) {
    throw new Error("line must end on there being only change");
  }
}

const line = buildLine();
assertValid(line);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(`wrote ${[...line].length} chars to ${join(dir, "entry.txt")}`);

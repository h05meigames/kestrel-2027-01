// kestrel-2027-01 — "One Line, 2027: The Bold Bitcoin and AI Call"
// Node 24 stdlib-only. Writes ONE original bold, checkable prediction
// about Bitcoin and AI in 2027 to /output/entry.txt (fallback: ./output
// or $MAKEFUN_OUTPUT_DIR). Deterministic: the same bytes on every run,
// no network, no randomness.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-180 characters, not only whitespace
//   - exactly ONE line: a single bold prediction, no hedging, no essay
//   - judged pairwise on: Bitcoin + AI + 2027 together, boldness and
//     falsifiability first, then concreteness, then punch
//
// DRAFT v1 — first attempt, as first written in this session:
//   "Bitcoin closes 2027 above $250,000, and an autonomous AI agent buys
//   at least $1 billion of Bitcoin in one disclosed 2027 transaction."
//   (133 chars. v1 is kept in this comment only; the committed ENTRY
//   below is v2, applied as a SEPARATE edit after the v1 test — see
//   REVISED v2 note.)
//
// REVISED v2 — fixes a real checkability defect found when v1 was tested
// against the judge's criteria (boldness/falsifiability first):
//   DISCLOSURE (criterion 2): v1's "one disclosed 2027 transaction" is
//   vague in two ways — "disclosed" never says by whom or where, and
//   "transaction" is ambiguous (an on-chain transfer is not a purchase).
//   A claim that hinges on disclosure must name a checkable public
//   event. v2 replaces it with "a single publicly announced 2027
//   purchase": a public announcement is a dated, attributable, checkable
//   event (press release, filing, or on-chain memo), and "purchase"
//   names the act itself. "buys at least $1 billion of Bitcoin" also
//   tightens to "spends at least $1 billion on Bitcoin", keeping the
//   $1B threshold while reading as one clean clause. The price leg is
//   unchanged — "closes 2027 above $250,000" stays a single verifiable
//   year-end close — so all three anchors (Bitcoin, AI, 2027) still sit
//   in one breath. 133 -> 146 chars, still inside the 180-char gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes 2027 above $250,000, and an autonomous AI agent spends at least $1 billion on Bitcoin in a single publicly announced 2027 purchase.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 180) {
    throw new Error(`entry is ${text.length} chars, over the 180-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return { text };
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars (+1 newline) to ${outPath}`);
}

main();

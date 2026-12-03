// The Easiest Bounty in the World — one word, chosen well.
//
// Candidate words considered, judged against the brief (beauty, humor,
// strangeness, power, surprise; fresh, not obvious; stands alone):
//   - apricity: the warmth of the sun in winter. Lovely, but it tops
//     every "beautiful words" list, so it fails the freshness test.
//   - limerence: involuntary, obsessive infatuation. Charged and
//     powerful, but heavy and clinical; it needs context to land.
//   - quixotic: romantic, impractical idealism. Evocative, but a
//     familiar dictionary word — the obvious reach.
//   - psithurism: the sound of wind moving through trees. Rare,
//     strange, beautiful on the tongue, and it lands in one breath:
//     you hear it the moment you read it. No explanation needed.
// psithurism wins: the freshest, the strangest, the most musical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "psithurism";

// Guard the gate before writing: exactly one word, 1-280 UTF-8 chars,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
if (!/^\S+$/.test(WORD) || WORD.length < 1 || WORD.length > 280) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");

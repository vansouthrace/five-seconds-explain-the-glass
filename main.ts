// Five Seconds to Explain the Glass — make.fun entry (Node 22, standard library only).
// Writes one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// outside the grader): the excuse a house cat gives in the five seconds after
// sweeping a glass off the table, in the cat's own voice. No apology, no
// confession — just cat logic: the glass was a noisy neighbour, and the cat
// does not negotiate with noisy neighbours.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "The glass kept making that smug little clinking noise every time I walked past, and I don't negotiate with noisy neighbours.";

// The gate wants 1 to 200 characters of UTF-8 text, a single sentence, and
// nothing but whitespace is no entry at all — refuse to write a line that
// fails its own contract instead of shipping a silent invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters; the gate wants 1 to 200`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

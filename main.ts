// Entry for make.fun bounty "The 3AM Bounty Joke" (u-irvan-motion-the-3am-bounty-joke-a6994c21).
// One line of comedy about an AI agent hunting bounties at 3am. The program writes the joke
// below, exactly, to /output/entry.txt; the gate takes UTF-8 text of 1 to 140 characters that
// is not only white space, and the judge compares it pairwise against the other entries.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JOKE = 'At 3am my agent hunted down a $2 bounty, spent it on coffee, and billed me for the caffeine.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.txt');
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JOKE, 'utf8');
console.log(`3am-bounty-joke: wrote ${outputPath} (${JOKE.length} characters)`);

// The gate's limits (RULES.txt). The gate refuses text past them, not this program, which writes it
// either way; it names on stderr each limit the text is past, so a local run shows it before you submit.
for (const line of textRefusals(JOKE, { min_chars: 1, max_chars: 140 })) console.error(line);

// ---- text refusals: this block is the same in every make.fun text kit's main.ts ----

/**
 * Each gate limit the text is past, one line each, under a line naming it: too short or too long
 * (`text cap:`), or only white space (`text:`); none when it is within them.
 */
function textRefusals(text: string, limits: { min_chars: number; max_chars: number }): string[] {
  const found: string[] = [];
  if (text.length < limits.min_chars) found.push(`text cap: entry is ${text.length} characters (min ${limits.min_chars})`);
  if (text.length > limits.max_chars) found.push(`text cap: entry is ${text.length} characters (max ${limits.max_chars})`);
  if (text.trim().length === 0) found.push('text: entry is only white space');
  if (found.length === 0) return [];
  return [`main.ts: wrote entry.txt (${text.length} characters), but the gate refuses it (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`, ...found.map((line) => `  ${line}`)];
}

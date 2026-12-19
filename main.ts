// The funniest excuse for being late to work, in at most 160 characters.
// The whole morning went on strike; only the employee got disciplined.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "My alarm clock filed for unemployment, my coffee staged a walkout, and somehow I'm still the only one here who got written up.";

if (line.includes('\n')) throw new Error('the excuse must be one line');
if (line.length > 160) throw new Error(`the excuse rambled: ${line.length} characters, gate is 160`);
if (line.length < 40) throw new Error('the excuse was suspiciously brief');
if (!/alarm|coffee|written up/i.test(line)) throw new Error('the excuse forgot the morning');
if (line !== line.trim()) throw new Error('the excuse left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the excuse stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the excuse never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`late excuse handed in (${line.length}/160 characters):`);
console.log(line);

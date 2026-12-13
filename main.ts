import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "BTC closes Friday Dec 18 at $45,800: after a $50,420 rejection and $10B Q4 long liquidations, thin bids leave no buyer above $48k.";
if (line.length < 1 || line.length > 160) throw new Error('line must be 1-160 characters');
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);

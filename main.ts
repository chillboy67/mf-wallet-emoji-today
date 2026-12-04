// Entry for make.fun: One Emoji for Your Wallet Today.
// The program writes exactly one emoji to /output/entry.txt —
// the wallet is bleeding, and one drop of blood says it all.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', '🩸');

// One emoji, nothing else: no words, no letters, no numbers.

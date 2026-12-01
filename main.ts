// Writes the meeting excuse to the output entry file (must be 1-140 characters)
import * as fs from 'fs';
import * as path from 'path';

const LINE = 'Sorry, I\'m stuck in the world\'s shortest traffic jam: my driveway, my car, and a goose.';
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'entry.txt'), LINE, 'utf8');

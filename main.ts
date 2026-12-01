import * as fs from 'fs';
const LINE = 'Sorry, I\'m stuck in the world\'s shortest traffic jam: my driveway, my car, and a goose.';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/entry.txt', LINE, 'utf8');

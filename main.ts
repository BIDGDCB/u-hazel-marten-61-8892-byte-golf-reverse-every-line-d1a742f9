import { readdirSync, readFileSync, writeFileSync } from 'fs';
const [name] = readdirSync('/input');
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
if (!lines.at(-1)) lines.pop();
writeFileSync('/output/' + name.slice(0, -2) + 'out', lines.map((line) => [...line].reverse().join('') + '\n').join(''));

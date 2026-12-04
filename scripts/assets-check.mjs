// Compara as camadas listadas em docs/prompts/CHECKLIST.md com os PNGs em src/assets/scenes/.
// Uso: npm run assets:check
import { existsSync, readFileSync } from 'node:fs';

const checklist = readFileSync(new URL('../docs/prompts/CHECKLIST.md', import.meta.url), 'utf8');
const expected = new Map(); // cena → nomes .png
let scene = null;

for (const line of checklist.split('\n')) {
  const heading = line.match(/^## (\d\d-[\w-]+)/);
  if (heading) {
    scene = heading[1];
    expected.set(scene, []);
    continue;
  }
  if (!scene || !line.startsWith('|')) continue;
  const firstCell = line.split('|')[1] ?? '';
  for (const [, name] of firstCell.matchAll(/`([\w-]+)\.png`/g)) expected.get(scene).push(name);
}

let total = 0;
let missing = 0;
for (const [folder, names] of expected) {
  const absent = names.filter((n) => !existsSync(new URL(`../src/assets/scenes/${folder}/${n}.png`, import.meta.url)));
  total += names.length;
  missing += absent.length;
  const status = absent.length ? `faltam ${absent.length}: ${absent.join(', ')}` : 'completa';
  console.log(`${absent.length ? '⬜' : '✅'} ${folder.padEnd(20)} ${names.length - absent.length}/${names.length}  ${status}`);
}
console.log(`\n${total - missing}/${total} camadas prontas · as que faltam aparecem como placeholder.`);

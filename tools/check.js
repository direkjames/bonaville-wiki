// Self-check: node tools/check.js [mods folder ...]
// With mods folders it also confirms every listed mod's jar is really in the pack.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const { CATEGORIES, GUIDES } = new Function(`${read('data.js')}; return { CATEGORIES, GUIDES };`)();

const ids = [...CATEGORIES, ...GUIDES].map((p) => p.id);
assert.strictEqual(new Set(ids).size, ids.length, 'duplicate page id');
for (const c of CATEGORIES) {
  assert(fs.existsSync(path.join(root, 'assets/icons', `${c.id}.png`)), `missing icon ${c.id}`);
  for (const [name, jar, what, , url = ''] of c.mods) {
    assert(name && jar && what, `incomplete entry in ${c.id}: ${name}`);
    assert(/^($|cf:|mr:|https:\/\/)/.test(url), `bad link for ${name}`);
  }
}
for (const g of GUIDES) {
  for (const [, target] of g.html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(target), `broken link #${target} in ${g.id}`);
}

const dirs = process.argv.slice(2);
if (dirs.length) {
  const jars = dirs.flatMap((d) => fs.readdirSync(d)).map((f) => f.toLowerCase());
  const missing = CATEGORIES.flatMap((c) => c.mods).filter(([, jar]) => !jars.some((f) => f.startsWith(jar.toLowerCase()))).map(([n, j]) => `${n} (${j})`);
  assert.strictEqual(missing.length, 0, `not in the pack: ${missing.join(', ')}`);
}
console.log(`ok: ${CATEGORIES.length} categories, ${CATEGORIES.reduce((n, c) => n + c.mods.length, 0)} mod entries, ${GUIDES.length} guides`);

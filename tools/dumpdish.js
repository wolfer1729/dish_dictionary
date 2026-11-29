// Prints dishes (ingredients + steps) compactly, by loading the app's data in Node.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]).filter((f) => f === 'js/core.js' || f.startsWith('js/data/'));
const ctx = { console, window: {}, localStorage: { getItem: () => null, setItem() {} }, document: { documentElement: { classList: { toggle() {} } }, addEventListener() {} }, navigator: {}, location: { hash: '' }, matchMedia: () => ({ matches: false }) };
ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const ids = process.argv.slice(2);
for (const id of ids) {
  const d = ctx.DD.byId[id]; if (!d) { console.log('MISSING', id); continue; }
  console.log(`\n### ${id} | ${d.name} | ${d.local || ''} | serves ${d.serves} | prep ${d.prep} cook ${d.cook}\nDESC: ${d.desc}`);
  console.log('ING: ' + d.ing.map((i) => typeof i === 'string' ? i : `${i[0] ?? ''} ${i[1] || ''} ${i[2]}${i[3] ? ' (' + i[3] + ')' : ''}`.trim()).join('; '));
  d.steps.forEach((s, n) => console.log(`S${n + 1}: [${s[0]}] ${s[1]}${s[2] ? ' {timer ' + s[2] + '}' : ''}${s[3] ? ' TIP: ' + s[3] : ''}`));
}

// Registers batch 13 (soups) and adds the dishes to regional families.
// usage: node tools/apply-batch13.js .
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || '.', TOOLS = path.join(ROOT, 'tools');
const edit = (f, a, b, l) => { const p = path.join(ROOT, f); const s = fs.readFileSync(p, 'utf8'); if (s.includes(b)) return console.log('already', l); if (!s.includes(a)) throw new Error('not found: ' + l); fs.writeFileSync(p, s.replace(a, b)); console.log('ok', l); };
const FILES = ['js/data/world-more-12.js'];
edit('index.html', '  <script src="js/data/regional.js"></script>', FILES.map((f) => `  <script src="${f}"></script>`).join('\n') + '\n  <script src="js/data/regional.js"></script>', 'index');
edit('sw.js', "'js/data/regional.js',", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js',", 'sw');
edit('sw.js', "const CACHE = 'dd-v27';", "const CACHE = 'dd-v28';", 'sw ver');
edit('tools/validate.js', "'js/data/regional.js', 'js/learn-data.js']", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js', 'js/learn-data.js']", 'validator files');
for (const f of FILES) {
  const p = path.join(ROOT, f); let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/methods: \[([^\]]*)\]/g, (all, inner) => 'methods: [' + [...new Set(inner.split(',').map((x) => x.trim()).filter(Boolean).map((x) => x === "'shallow-fry'" ? "'saute'" : x === "'boil'" ? "'simmer'" : x))].join(', ') + ']');
  fs.writeFileSync(p, s);
}
const block = `  /* ---------------- batch 13 ---------------- */
  F('cream-soups', 'Creamy blended soups', ['potato-leek-soup', 'vichyssoise', 'carrot-ginger-soup', 'broccoli-cheddar-soup', 'cauliflower-soup', 'corn-potage', 'palak-soup', 'red-pepper-soup', 'cream-of-mushroom', 'pumpkin-soup', 'tomato-soup'], [
    ['France', 'Velouté: soups thickened with a light roux and finished with cream.'],
    ['Scotland', 'Cullen skink: creamy potato soup (usually with smoked fish).'],
  ]);
  ADD('veg-soups', ['potato-leek-soup', 'vichyssoise', 'carrot-ginger-soup', 'broccoli-cheddar-soup', 'red-pepper-soup', 'cauliflower-soup', 'split-pea-soup', 'avgolemono', 'stracciatella', 'mushroom-barley-soup', 'shchi', 'hungarian-mushroom-soup', 'sopa-de-ajo', 'adas-bi-hamod', 'yayla-corbasi', 'black-bean-soup', 'sopa-de-tortilla', 'sopa-de-fideo', 'chupe-de-quinoa', 'changua', 'egg-drop-soup', 'veg-wonton-soup', 'corn-potage', 'kenchinjiru', 'doenjang-jjigae', 'canh-chua-chay', 'tamatar-shorba', 'palak-soup', 'dal-shorba', 'egusi-soup']);
  ADD('potatoes-europe', ['potato-leek-soup', 'vichyssoise']);
  ADD('bean-stews', ['split-pea-soup', 'black-bean-soup']);
  ADD('mexico-tortilla', ['sopa-de-tortilla']);
  ADD('eggs', ['avgolemono', 'stracciatella', 'egg-drop-soup', 'sopa-de-ajo', 'changua']);
  ADD('mushrooms', ['mushroom-barley-soup', 'hungarian-mushroom-soup']);
  ADD('borscht', ['shchi']);
  ADD('lentils-world', ['adas-bi-hamod']);
  ADD('yogurt-curry', ['yayla-corbasi']);
  ADD('dumplings', ['veg-wonton-soup']);
  ADD('japanese-soups', ['corn-potage', 'kenchinjiru']);
  ADD('kimchi-stews', ['doenjang-jjigae']);
  ADD('tomato-soup', ['tamatar-shorba', 'red-pepper-soup']);
  ADD('greens', ['palak-soup', 'egusi-soup']);
  ADD('dal', ['dal-shorba']);
  ADD('peru', ['chupe-de-quinoa']);

  /* ---------------- index ---------------- */`;
const rf = path.join(ROOT, 'js/data/regional.js');
let r = fs.readFileSync(rf, 'utf8');
if (!r.includes('batch 13 ----')) { r = r.replace('  /* ---------------- index ---------------- */', block); fs.writeFileSync(rf, r); console.log('ok families'); }
const ids = FILES.flatMap((f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
const all = fs.readFileSync(path.join(TOOLS, 'out', 'all-ids.txt'), 'utf8').split(/\s+/);
console.log('new ids', ids.length, '| duplicates:', ids.filter((i) => all.includes(i)).join(',') || 'none', '| without family:', ids.filter((id) => !block.includes(`'${id}'`)).join(',') || 'none');

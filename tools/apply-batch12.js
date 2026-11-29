// Registers batch 12 (pizzas, burgers, sandwiches) and adds the dishes to regional families.
// usage: node tools/apply-batch12.js .
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || '.', TOOLS = path.join(ROOT, 'tools');
const edit = (f, a, b, l) => { const p = path.join(ROOT, f); const s = fs.readFileSync(p, 'utf8'); if (s.includes(b)) return console.log('already', l); if (!s.includes(a)) throw new Error('not found: ' + l); fs.writeFileSync(p, s.replace(a, b)); console.log('ok', l); };
const FILES = ['js/data/world-more-11.js'];
edit('index.html', '  <script src="js/data/regional.js"></script>', FILES.map((f) => `  <script src="${f}"></script>`).join('\n') + '\n  <script src="js/data/regional.js"></script>', 'index');
edit('sw.js', "'js/data/regional.js',", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js',", 'sw');
edit('sw.js', "const CACHE = 'dd-v26';", "const CACHE = 'dd-v27';", 'sw ver');
edit('tools/validate.js', "'js/data/regional.js', 'js/learn-data.js']", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js', 'js/learn-data.js']", 'validator files');
for (const f of FILES) {
  const p = path.join(ROOT, f); let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/methods: \[([^\]]*)\]/g, (all, inner) => 'methods: [' + [...new Set(inner.split(',').map((x) => x.trim()).filter(Boolean).map((x) => x === "'shallow-fry'" ? "'saute'" : x === "'boil'" ? "'simmer'" : x))].join(', ') + ']');
  fs.writeFileSync(p, s);
}
const block = `  /* ---------------- batch 12 ---------------- */
  F('burgers', 'Burgers', ['black-bean-burger', 'aloo-tikki-burger', 'paneer-burger', 'chickpea-burger', 'portobello-burger', 'halloumi-burger', 'quinoa-burger', 'aussie-beetroot-burger', 'bbq-jackfruit-burger', 'rice-burger', 'lentil-walnut-burger', 'vada-pav', 'dabeli'], [
    ['Mumbai', 'Vada pav and dabeli are India’s street “burgers”.'],
    ['Japan', 'MOS Burger’s rice burger uses griddled rice instead of a bun.'],
    ['Australia', 'A slice of pickled beetroot makes it an Aussie burger.'],
  ]);
  F('sandwiches', 'Sandwiches & toasties', ['grilled-cheese', 'caprese-panini', 'veg-club-sandwich', 'egg-mayo-sandwich', 'cucumber-sandwiches', 'mushroom-cheesesteak', 'veg-muffuletta', 'chutney-sandwich', 'croque-champignon', 'tamago-sando', 'bombay-sandwich', 'cheese-toastie', 'tofu-banh-mi', 'sabich', 'welsh-rarebit', 'garlic-mushroom-toast', 'molletes'], [
    ['Vietnam', 'Bánh mì: French baguette with pickled vegetables and herbs.'],
    ['Cuba', 'Cubano: pressed sandwich with pickles and mustard (usually with pork).'],
    ['Israel', 'Sabich: pita with fried eggplant and egg.'],
  ]);
  ADD('pizza', ['pizza-marinara', 'quattro-formaggi', 'pizza-funghi', 'pizza-ortolana', 'pizza-patate', 'pizza-fritta', 'calzone', 'pesto-pizza', 'sfincione', 'ny-cheese-pizza', 'detroit-pizza', 'deep-dish-pizza', 'paneer-tikka-pizza', 'farmhouse-pizza', 'flammkuchen']);
  ADD('veg-soups', ['hot-sour-soup']);

  /* ---------------- index ---------------- */`;
const rf = path.join(ROOT, 'js/data/regional.js');
let r = fs.readFileSync(rf, 'utf8');
if (!r.includes('batch 12 ----')) { r = r.replace('  /* ---------------- index ---------------- */', block); fs.writeFileSync(rf, r); console.log('ok families'); }
const ids = FILES.flatMap((f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
const all = fs.readFileSync(path.join(TOOLS, 'out', 'all-ids.txt'), 'utf8').split(/\s+/);
console.log('new ids', ids.length, '| duplicates:', ids.filter((i) => all.includes(i)).join(',') || 'none', '| without family:', ids.filter((id) => !block.includes(`'${id}'`)).join(',') || 'none');

// Registers batch 14 (Indian home cooking) and adds the dishes to regional families.
// usage: node tools/apply-batch14.js .
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || '.', TOOLS = path.join(ROOT, 'tools');
const edit = (f, a, b, l) => { const p = path.join(ROOT, f); const s = fs.readFileSync(p, 'utf8'); if (s.includes(b)) return console.log('already', l); if (!s.includes(a)) throw new Error('not found: ' + l); fs.writeFileSync(p, s.replace(a, b)); console.log('ok', l); };
const FILES = ['js/data/india-more-10.js'];
edit('index.html', '  <script src="js/data/regional.js"></script>', FILES.map((f) => `  <script src="${f}"></script>`).join('\n') + '\n  <script src="js/data/regional.js"></script>', 'index');
edit('sw.js', "'js/data/regional.js',", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js',", 'sw');
edit('sw.js', "const CACHE = 'dd-v29';", "const CACHE = 'dd-v30';", 'sw ver');
edit('tools/validate.js', "'js/data/regional.js', 'js/learn-data.js']", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js', 'js/learn-data.js']", 'validator files');
for (const f of FILES) {
  const p = path.join(ROOT, f); let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/methods: \[([^\]]*)\]/g, (all, inner) => 'methods: [' + [...new Set(inner.split(',').map((x) => x.trim()).filter(Boolean).map((x) => x === "'shallow-fry'" ? "'saute'" : x === "'boil'" ? "'simmer'" : x))].join(', ') + ']');
  fs.writeFileSync(p, s);
}
const block = `  /* ---------------- batch 14 ---------------- */
  F('pickles', 'Indian pickles (achar)', ['nimbu-achar', 'aam-ka-achar', 'gajar-mooli-achar', 'hari-mirch-achar', 'avakaya'], [
    ['Kerala', 'Naranga achar: lime pickle with gingelly oil and fenugreek.'],
    ['Gujarat', 'Chhundo: sweet grated-mango pickle cooked in the sun.'],
    ['Bengal', 'Kasundi: pungent fermented mustard relish.'],
  ]);
  ADD('gourds', ['tinda-masala', 'bharwan-karela', 'turai-sabzi', 'beerakaya-pachadi']);
  ADD('potato', ['arbi-fry', 'aloo-baingan', 'aloo-shimla-mirch', 'dahi-aloo']);
  ADD('brinjal', ['aloo-baingan']);
  ADD('mixed-veg', ['khatta-meetha-kaddu', 'gajar-matar', 'patta-gobhi', 'kathal-sabzi', 'suran-fry', 'gawar-sabzi']);
  ADD('south-veg-sides', ['beans-poriyal', 'vazhakkai-fry']);
  ADD('yogurt-curry', ['dahi-aloo']);
  ADD('mushrooms', ['mushroom-matar']);
  ADD('tofu', ['meal-maker-curry']);
  ADD('dal', ['dhuli-urad-dal', 'lauki-chana-dal', 'moong-dal-fry']);
  ADD('chutney', ['pudina-chutney', 'lehsun-chutney', 'vengaya-chutney', 'beerakaya-pachadi']);
  ADD('upma', ['semiya-upma', 'bread-upma']);
  ADD('eggs', ['egg-bhurji']);
  ADD('fried-breads', ['puri-masala']);
  ADD('gram-flour', ['oats-chilla']);
  ADD('pancakes', ['oats-chilla']);

  /* ---------------- index ---------------- */`;
const rf = path.join(ROOT, 'js/data/regional.js');
let r = fs.readFileSync(rf, 'utf8');
if (!r.includes('batch 14 ----')) { r = r.replace('  /* ---------------- index ---------------- */', block); fs.writeFileSync(rf, r); console.log('ok families'); }
const ids = FILES.flatMap((f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
const all = fs.readFileSync(path.join(TOOLS, 'out', 'all-ids.txt'), 'utf8').split(/\s+/);
console.log('new ids', ids.length, '| duplicates:', ids.filter((i) => all.includes(i)).join(',') || 'none', '| without family:', ids.filter((id) => !block.includes(`'${id}'`)).join(',') || 'none');

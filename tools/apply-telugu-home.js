// Registers the Telugu home-cooking batch (curries, fries, pulusulu), the oil-free features and the families.
// usage: node tools/apply-telugu-home.js .
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2] || '.';
const edit = (f, a, b, l) => { const p = path.join(ROOT, f); const s = fs.readFileSync(p, 'utf8'); if (s.includes(b)) return console.log('already', l); if (!s.includes(a)) throw new Error('not found: ' + l); fs.writeFileSync(p, s.replace(a, b)); console.log('ok', l); };
const FILES = ['js/data/telugu-home-1.js', 'js/data/telugu-home-2.js'];

// data files: page, offline cache, validator
edit('index.html', '  <script src="js/data/regional.js"></script>', FILES.map((f) => `  <script src="${f}"></script>`).join('\n') + '\n  <script src="js/data/regional.js"></script>', 'index');
edit('sw.js', "'js/data/regional.js',", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js',", 'sw');
edit('tools/validate.js', "'js/data/regional.js', 'js/learn-data.js']", FILES.map((f) => `'${f}'`).join(', ') + ", 'js/data/regional.js', 'js/learn-data.js']", 'validator files');
let sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'); sw = sw.replace(/const CACHE = 'dd-v(\d+)';/, (m, n) => `const CACHE = 'dd-v${+n + 1}';`); fs.writeFileSync(path.join(ROOT, 'sw.js'), sw);

// families
const block = `  /* ---------------- Telugu home cooking ---------------- */
  F('telugu-kura', 'Telugu kuralu (everyday curries)', ['tomato-kura', 'bendakaya-kura', 'chamagadda-kura', 'vankaya-tomato-kura', 'alugadda-tomato-kura', 'dondakaya-tomato-kura', 'beerakaya-senagapappu-kura', 'sorakaya-palu-kura', 'potlakaya-kobbari-kura', 'cabbage-pesarapappu-kura', 'beans-carrot-kura', 'cauliflower-batani-kura', 'capsicum-senagapindi-kura', 'chikkudukaya-alugadda-kura', 'goruchikkudu-palli-kura', 'kanda-bachali-kura', 'gutti-vankaya', 'meal-maker-curry'], [
    ['Godavari', 'Kanda bachali and aava pettina kuralu: curries finished with raw mustard paste.'],
    ['Rayalaseema', 'Hotter curries with more red chili and less coconut.'],
    ['Telangana', 'Curries thickened with roasted besan, peanut or sesame powder.'],
  ]);
  F('vepudu', 'Vepudu (Telugu dry fries)', ['bendakaya-vepudu', 'chamagadda-vepudu', 'vankaya-vepudu', 'alugadda-vepudu', 'aratikaya-vepudu', 'kakarakaya-vepudu', 'thotakura-vepudu', 'dondakaya-vepudu', 'aloo-vellulli-karam'], [
    ['Andhra Pradesh', 'Finished with karam podi or kobbari karam for a spicy crust.'],
    ['Tamil Nadu', 'Poriyal and varuval: dry vegetables with coconut or roasted spice powder.'],
    ['Kerala', 'Mezhukkupuratti: vegetables tossed in coconut oil with crushed shallots.'],
  ]);
  F('pulusu', 'Pulusu (Telugu tamarind stews)', ['chamagadda-pulusu', 'vankaya-pulusu', 'sorakaya-pulusu', 'kakarakaya-pulusu', 'mulakkada-pulusu', 'gummadikaya-pulusu', 'mukkala-pulusu', 'bendakaya-pulusu', 'majjiga-pulusu', 'pacchi-pulusu'], [
    ['Tamil Nadu', 'Vathal and kara kuzhambu: thicker tamarind gravies with sun-dried vegetables.'],
    ['Karnataka', 'Huli and gojju: tamarind curries with jaggery and spice powder.'],
  ]);
  ADD('potato', ['alugadda-tomato-kura', 'alugadda-vepudu', 'chikkudukaya-alugadda-kura']);
  ADD('brinjal', ['vankaya-tomato-kura', 'vankaya-vepudu', 'vankaya-pulusu']);
  ADD('gourds', ['dondakaya-tomato-kura', 'beerakaya-senagapappu-kura', 'sorakaya-palu-kura', 'potlakaya-kobbari-kura', 'kakarakaya-vepudu', 'kakarakaya-pulusu', 'sorakaya-pulusu']);
  ADD('dal', ['palakura-pappu', 'mudda-pappu', 'pappu-charu']);

  /* ---------------- index ---------------- */`;
const rf = path.join(ROOT, 'js/data/regional.js');
let r = fs.readFileSync(rf, 'utf8');
if (!r.includes('Telugu home cooking ----')) { r = r.replace('  /* ---------------- index ---------------- */', block); fs.writeFileSync(rf, r); console.log('ok families'); }

// duplicates and family coverage
const ids = FILES.flatMap((f) => [...fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
const others = fs.readdirSync(path.join(ROOT, 'js/data')).filter((f) => f.endsWith('.js') && !FILES.includes('js/data/' + f) && !/^(detail|chef|te|ingredients|regional)/.test(f))
  .flatMap((f) => [...fs.readFileSync(path.join(ROOT, 'js/data', f), 'utf8').matchAll(/id: '([a-z0-9-]+)'/g)].map((m) => m[1]));
console.log('new ids', ids.length, '| duplicates:', ids.filter((i) => others.includes(i)).join(',') || 'none', '| without family:', ids.filter((id) => !block.includes(`'${id}'`)).join(',') || 'none');

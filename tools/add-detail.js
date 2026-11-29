// Registers js/data/detail-N.js: index.html (after the previous detail file), sw.js SHELL + cache bump, validator list.
// usage (from the project root): node tools/add-detail.js N
const fs = require('fs');
const n = +process.argv[2];
if (!n || n < 2) throw new Error('usage: node tools/add-detail.js N   (N >= 2)');
const prev = `js/data/detail-${n - 1}.js`, cur = `js/data/detail-${n}.js`;
if (!fs.existsSync(cur)) throw new Error('missing ' + cur);
const rep = (f, a, b, l) => { let s = fs.readFileSync(f, 'utf8'); if (s.includes(b)) return console.log('already', l); if (!s.includes(a)) throw new Error('not found: ' + l); s = s.replace(a, b); fs.writeFileSync(f, s); console.log('ok', l); };
rep('index.html', `  <script src="${prev}"></script>`, `  <script src="${prev}"></script>\n  <script src="${cur}"></script>`, 'index');
rep('sw.js', `'${prev}',`, `'${prev}', '${cur}',`, 'sw');
let sw = fs.readFileSync('sw.js', 'utf8'); sw = sw.replace(/const CACHE = 'dd-v(\d+)';/, (m, v) => `const CACHE = 'dd-v${+v + 1}';`); fs.writeFileSync('sw.js', sw); console.log('ok cache bump');
rep('tools/validate.js', `'${prev}',`, `'${prev}', '${cur}',`, 'validator');

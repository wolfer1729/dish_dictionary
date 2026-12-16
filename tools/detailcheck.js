// Checks the detailed-steps + Telugu files (js/data/detail-*.js).
// usage: node tools/detailcheck.js [ROOT]   (prints problems and a coverage summary)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]).filter((f) => f === 'js/core.js' || f.startsWith('js/data/') || f === 'js/learn-data.js');
const ctx = { console, localStorage: { getItem: () => null, setItem() {} }, document: { documentElement: { classList: { toggle() {} } }, addEventListener() {} }, navigator: {}, location: { hash: '' }, matchMedia: () => ({ matches: false }) };
ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
const DD = ctx.DD, problems = [];
const TE = /[ఀ-౿]/, TECH = /\[\[([\w-]+)(?:\|[^\]]+)?\]\]/g;
const techOk = (s, where) => { for (const m of String(s || '').matchAll(TECH)) if (!DD.tech[m[1]]) problems.push(`${where}: unknown technique [[${m[1]}]]`); };
let words = 0, teCount = 0, rewritten = 0;
for (const [id, det] of Object.entries(DD.DETAIL || {})) {
  const d = DD.byId[id];
  if (!d) { problems.push(`${id}: no such dish`); continue; }
  if (det.steps) rewritten++;
  if (det.steps) det.steps.forEach((s, i) => {
    if (!s[0] || !s[1]) problems.push(`${id} step ${i + 1}: missing title or text`);
    if (s[2] != null && typeof s[2] !== 'number') problems.push(`${id} step ${i + 1}: timer must be a number`);
    techOk(s[1], `${id} step ${i + 1}`); techOk(s[3], `${id} tip ${i + 1}`);
    words += (s[1] + ' ' + (s[3] || '')).split(/\s+/).length;
  });
  if (det.te) {
    teCount++;
    const te = det.te;
    if (!te.name || !TE.test(te.name)) problems.push(`${id}: Telugu name missing`);
    if (!te.desc || !TE.test(te.desc)) problems.push(`${id}: Telugu description missing`);
    if (!te.steps || te.steps.length !== d.steps.length) problems.push(`${id}: ${te.steps ? te.steps.length : 0} Telugu steps for ${d.steps.length} English steps`);
    (te.steps || []).forEach((s, i) => {
      if (!TE.test(s[0]) || !TE.test(s[1])) problems.push(`${id} te step ${i + 1}: not Telugu`);
      techOk(s[1], `${id} te step ${i + 1}`); techOk(s[2], `${id} te tip ${i + 1}`);
      const en = d.steps[i];
      if (en && en[3] && !s[2]) problems.push(`${id} te step ${i + 1}: English has a tip, Telugu does not`);
    });
  }
}
// inline Telugu (te inside the dish itself) and oil-free text
for (const d of DD.dishes) {
  if (!d.te || (DD.DETAIL || {})[d.id]) continue;
  teCount++;
  if (!TE.test(d.te.name || '') || !TE.test(d.te.desc || '')) problems.push(d.id + ': Telugu name or description missing');
  if (!d.te.steps || d.te.steps.length !== d.steps.length) problems.push(d.id + ': ' + (d.te.steps ? d.te.steps.length : 0) + ' Telugu steps for ' + d.steps.length + ' English steps');
  (d.te.steps || []).forEach((st, i) => { if (!TE.test(st[0]) || !TE.test(st[1])) problems.push(d.id + ' te step ' + (i + 1) + ': not Telugu'); techOk(st[1], d.id + ' te step ' + (i + 1)); if (d.steps[i] && d.steps[i][3] && !st[2]) problems.push(d.id + ' te step ' + (i + 1) + ': English has a tip, Telugu does not'); });
  d.steps.forEach((st, i) => techOk(st[1], d.id + ' step ' + (i + 1)));
  if (d.nooil && !(d.te.nooil && TE.test(d.te.nooil))) problems.push(d.id + ': oil-free method has no Telugu');
}
for (const x of (DD.CHEF ? DD.CHEF.items : [])) if (x.teSteps && x.teSteps.length !== x.steps.length) problems.push('chef ' + x.id + ': ' + x.teSteps.length + ' Telugu steps for ' + x.steps.length);
const withTe = DD.dishes.filter((d) => d.te).length, withNoOil = DD.dishes.filter((d) => d.nooil).length;
const india = DD.dishes.filter((d) => d.country === 'India');
const done = Object.keys(DD.DETAIL || {}).filter((id) => DD.byId[id]);
console.log(`Detailed dishes: ${done.length} (${teCount} with Telugu) · Indian dishes done: ${done.filter((id) => DD.byId[id].country === 'India').length} of ${india.length} · ${rewritten} with rewritten English steps (avg ${Math.round(words / Math.max(1, rewritten))} words)`);
console.log('Dishes with Telugu text: ' + withTe + ' · with an oil-free method: ' + withNoOil);
console.log(problems.length ? problems.join('\n') : 'NO PROBLEMS');

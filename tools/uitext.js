// Lists the interface text on every screen (not dish names or recipe text), to build the Telugu dictionary.
// usage: node uitext.js ROOT OUT BROWSER   -> writes OUT/uitext.json  [{t, n, where}] and prints untranslated count
// When the app has a Telugu mode (S.prefs.lang='te'), it also reports which strings are still English: OUT/uitext-missing.txt
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const [ROOT, OUT, BROWSER, MODE = 'en'] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const click = (sel) => `(() => { const b = document.querySelector('${sel}'); if (b) b.click(); return !!b; })()`;
const ROUTES = [
  ['#/'], ['#/explore'], ['#/explore', click('[data-act="open-filters"],.filter-btn,#fbtn')], ['#/countries'], ['#/countries?c=India'],
  ['#/dish/paneer-butter-masala'], ['#/dish/masala-dosa'], ['#/cook/paneer-butter-masala'], ['#/pantry'], ['#/ingredients'],
  ['#/dish/paneer-butter-masala', click('.ing-link')], ['#/dish/paneer-butter-masala', click('[data-act="tech"]')],
  ['#/dish/paneer-butter-masala', click('[data-act="plan"]')], ['#/dish/paneer-butter-masala', click('[data-act="cooked"]')],
  ['#/learn'], ['#/learn/dhaba-secrets'], ['#/learn/fix'], ['#/learn/subs'], ['#/learn/temps'], ['#/learn/heat'], ['#/learn/convert'],
  ['#/learn/pantry'], ['#/learn/glossary'], ['#/learn/path'], ['#/learn/chef'], ['#/planner'], ['#/shopping'], ['#/me'], ['#/add'],
  ['#/', click('[data-act="palette"]')],
];
function grab(mode) {
  const skip = 'script,style,noscript,.ing-link,.ing-te,[lang]:not(html),input,textarea,select,.steps,.step,.dish-hero h1,.card h3,.story,.ing-names';
  const out = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) {
    const p = n.parentElement; if (!p || p.closest(skip)) continue;
    const s = getComputedStyle(p); if (s.display === 'none' || s.visibility === 'hidden') continue;
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (!t || !/[A-Za-z]{2}/.test(t) || t.length > 160) continue;
    out.push([t, p.tagName.toLowerCase() + (typeof p.className === 'string' && p.className ? '.' + p.className.split(' ')[0] : '')]);
  }
  document.querySelectorAll('[placeholder],[title],[aria-label]').forEach((el) => { if (el.closest('[lang]:not(html)')) return; ['placeholder', 'title', 'aria-label'].forEach((a) => { const v = el.getAttribute(a); if (v && /[A-Za-z]{2}/.test(v)) out.push([v, '@' + a]); }); });
  return out;
}
(async () => {
  const prof = path.join(OUT, 'txtprof'); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {}
  const br = spawn(BROWSER, ['--headless=new', '--remote-debugging-port=9353', '--user-data-dir=' + prof, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let list; for (let i = 0; i < 40; i++) { try { list = await (await fetch('http://127.0.0.1:9353/json/list')).json(); if (list.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const pend = {}; const errors = [];
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } if (d.method === 'Runtime.exceptionThrown') errors.push((d.params.exceptionDetails.exception || {}).description); });
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); setTimeout(() => { if (pend[i]) { delete pend[i]; r({ result: { result: {} } }); } }, 20000); });
  const ev = async (e) => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.result.exceptionDetails ? null : r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  const base = 'file:///' + path.resolve(ROOT, 'index.html').replace(/\\/g, '/');
  await send('Page.navigate', { url: base + '#/' }); await sleep(1500);
  if (MODE === 'te') { await ev(`(() => { const p = JSON.parse(localStorage.getItem('dd:prefs') || '{}'); p.lang = 'te'; localStorage.setItem('dd:prefs', JSON.stringify(p)); })()`); await send('Page.reload'); await sleep(1500); }
  const seen = new Map();
  for (const [hash, act] of ROUTES) {
    await send('Page.navigate', { url: base + hash }); await sleep(1200); await ev('location.reload()'); await sleep(1300);
    if (act) { await ev(act); await sleep(600); }
    const got = (await ev('(' + grab.toString() + ')()')) || [];
    for (const [t, where] of got) { const e = seen.get(t) || { t, n: 0, where: new Set() }; e.n++; e.where.add(hash.split('?')[0].split('/').slice(0, 3).join('/') + ' ' + where); seen.set(t, e); }
  }
  const arr = [...seen.values()].map((e) => ({ t: e.t, n: e.n, where: [...e.where].slice(0, 3) })).sort((a, b) => b.n - a.n);
  fs.writeFileSync(path.join(OUT, MODE === 'te' ? 'uitext-missing.json' : 'uitext.json'), JSON.stringify(arr, null, 1));
  console.log(arr.length, 'strings', MODE === 'te' ? 'still in English' : '');
  console.log('JS errors:', errors.length ? errors.join('\n') : 'NONE');
  ws.close(); br.kill(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {} process.exit(0); }, 1200);
})();

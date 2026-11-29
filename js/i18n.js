/* ==========================================================================
   Language: English or Telugu (తెలుగు).
   In Telugu mode every interface label that is in DD.TE (js/data/te.js) is swapped
   for its Telugu text as the screen renders. Unknown text stays English, so nothing
   ever breaks. Recipe content gets Telugu batch by batch (dish.te fields).
   ========================================================================== */
'use strict';
(function () {
  const DICT = DD.TE || {}, PAT = DD.TE_PAT || [];
  const isTe = () => S.prefs.lang === 'te';
  DD.isTe = isTe;
  const SKIP = 'script,style,textarea,input,select,code,kbd,.ing-link,.ing-te,.notr,[lang]:not(html)';
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const ASKIP = '.ing-link,.notr,[lang]:not(html)';

  // Split "  🥕 Vegetarian:  " into lead / core / tail, translate the core.
  const SPLIT = /^(\s*[^A-Za-z0-9]*?)([A-Za-z0-9][\s\S]*?)?([\s.:…!?→↓]*)$/;
  function trCore(c) {
    if (Object.prototype.hasOwnProperty.call(DICT, c)) return DICT[c];
    for (const [re, rep] of PAT) if (re.test(c)) return c.replace(re, rep);
    if (c.includes(' · ')) {
      const parts = c.split(' · '); let hit = false;
      const out = parts.map((p) => { const r = tr(p); if (r != null) { hit = true; return r; } return p; });
      return hit ? out.join(' · ') : null;
    }
    return null;
  }
  function tr(text) {
    const m = SPLIT.exec(text);
    if (!m || !m[2]) return null;
    const r = trCore(m[2]);
    return r == null ? null : m[1] + r + m[3];
  }
  DD.tr = (en) => (isTe() ? tr(en) || en : en);

  const seen = new WeakMap();
  function doText(n) {
    const t = n.data;
    if (seen.get(n) === t || !/[A-Za-z]/.test(t)) return;
    const p = n.parentElement;
    if (!p || p.closest(SKIP)) { seen.set(n, t); return; }
    const r = tr(t);
    if (r != null && r !== t) n.data = r;
    seen.set(n, n.data);
  }
  function doAttrs(el) {
    if (el.closest(ASKIP)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v || !/[A-Za-z]/.test(v)) continue;
      const r = tr(v);
      if (r != null && r !== v) el.setAttribute(a, r);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) doText(n);
    if (root.matches('[placeholder],[title],[aria-label]')) doAttrs(root);
    root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(doAttrs);
  }

  function start() {
    document.documentElement.lang = 'te';
    document.documentElement.classList.add('lang-te');
    walk(document.body);
    new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttrs(m.target);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // Switching language reloads the page so every screen is rebuilt cleanly.
  DD.setLang = function (lang) {
    if ((S.prefs.lang || 'en') === lang) return;
    S.prefs.lang = lang; S.save('prefs');
    location.reload();
  };
  function syncBtn() {
    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      b.textContent = isTe() ? 'EN' : 'అ';
      b.title = isTe() ? 'Switch to English' : 'తెలుగులో చూడండి (Telugu)';
      b.setAttribute('aria-label', b.title);
    });
  }
  syncBtn();
  if (isTe()) start();
})();

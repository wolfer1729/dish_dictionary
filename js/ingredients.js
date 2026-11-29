/* ==========================================================================
   Ingredient guide: link every recipe ingredient to a card (names in English, Hindi, Telugu;
   what it is, how to choose and store it, substitutes, dishes that use it) and an Ingredients page.
   ========================================================================== */
'use strict';
(function () {
  const { esc, openModal } = U;
  const CATS = {
    spice: '🌶️ Spices', blend: '🥣 Spice blends', herb: '🌿 Herbs', aromatic: '🧄 Onion, garlic, ginger & chilies', leafy: '🥬 Leafy greens',
    veg: '🥕 Vegetables', fruit: '🍋 Fruits & sour things', pulse: '🫘 Dals & beans', grain: '🍚 Rice, grains & noodles', flour: '🌾 Flours',
    dairy: '🥛 Milk, curd & eggs', cheese: '🧀 Cheese', fat: '🫙 Oils & fats', sweet: '🍯 Sugar & sweeteners', nut: '🥜 Nuts, seeds & dried fruit',
    baking: '🧁 Baking', sauce: '🍶 Sauces & condiments', protein: '⬜ Tofu & soy', flavour: '🌹 Flavourings', snack: '🫙 Pickles, chutneys & crunch', basic: '🧂 Basics',
  };
  DD.ING_CATS = CATS;
  const list = (DD.INGS || []).map((r) => ({ key: r[0], emoji: r[1], cat: r[2], re: new RegExp(r[3], 'i'), en: r[4], hi: r[5], te: r[6], what: r[7], tip: r[8], subs: r[9] }));
  const byKey = {}; list.forEach((x) => { byKey[x.key] = x; });
  DD.ingList = list; DD.ingByKey = byKey;

  // The entry whose pattern matches the longest part of the name wins ("coconut milk" beats "coconut").
  const cache = new Map();
  DD.ingFind = function (name) {
    const n = String(name || '').toLowerCase().trim();
    if (cache.has(n)) return cache.get(n);
    let best = null, len = 0;
    if (!/^(water|ice|.*\bwater)$/.test(n) || /rose|kewra|blossom|coconut/.test(n)) {
      for (const x of list) { const m = n.match(x.re); if (m && m[0].length > len) { best = x; len = m[0].length; } }
    }
    cache.set(n, best);
    return best;
  };
  const te = () => S.prefs.lang === 'te';
  DD.ingLabel = (x) => (te() ? `${x.te} · ${x.en}` : x.en);

  // Dishes that use an ingredient (computed once per key).
  const usedCache = {};
  function usedIn(key) {
    if (!usedCache[key]) usedCache[key] = DD.dishes.filter((d) => d.items.some((i) => { const f = DD.ingFind(i[2]); return f && f.key === key; })).map((d) => d.id);
    return usedCache[key].map((id) => DD.byId[id]).filter((d) => d && DD.pool().includes(d));
  }

  V.ingModal = function (key) {
    const x = byKey[key];
    if (!x) return;
    const uses = usedIn(key);
    openModal(`
      <div class="ing-card-head"><span class="ico">${x.emoji}</span><div>
        <div class="eyebrow" style="margin:0">${esc(CATS[x.cat] || 'Ingredient')}</div>
        <h2 style="margin:0">${esc(te() ? x.te : x.en)}</h2>
        <div class="ing-names"><span><small>English</small>${esc(x.en)}</span><span><small>हिन्दी</small>${esc(x.hi)}</span><span lang="te"><small>తెలుగు</small>${esc(x.te)}</span></div>
      </div></div>
      <p class="lead" style="font-size:1rem">${esc(x.what)}</p>
      <div class="callout tip"><b>Choose, store & use</b>${esc(x.tip)}</div>
      <div class="callout"><b>No ${esc(x.en.toLowerCase())}?</b>${esc(x.subs)}</div>
      ${uses.length ? `<h4 style="margin-top:16px">Used in ${uses.length} ${uses.length === 1 ? 'dish' : 'dishes'}</h4>
        <div class="ing-uses">${uses.slice(0, 14).map((d) => `<a href="#/dish/${d.id}" data-modal-close><span>${d.emoji}</span>${esc(d.name)}</a>`).join('')}</div>
        ${uses.length > 14 ? `<a class="btn sm" href="#/explore?q=${encodeURIComponent(x.en.split(/[(/&]/)[0].trim().toLowerCase())}" data-modal-close>See all in Explore</a>` : ''}` : ''}
      <p style="margin-top:14px"><a class="btn sm ghost" href="#/ingredients" data-modal-close>📖 All ingredients</a></p>
    `, { label: x.en });
  };

  V.ingredientsPage = function (qs) {
    const p = new URLSearchParams(qs || '');
    const cat = p.get('cat') || '';
    const tile = (x) => `<button type="button" class="ing-tile" data-act="ing" data-k="${x.key}" data-s="${esc((x.en + ' ' + x.hi + ' ' + x.te).toLowerCase())}">
        <span class="ie">${x.emoji}</span><span class="in"><b>${esc(x.en)}</b><small lang="te">${esc(x.te)}</small><small>${esc(x.hi)}</small></span></button>`;
    const cats = Object.keys(CATS).filter((c) => list.some((x) => x.cat === c));
    return {
      title: 'Ingredients',
      html: `
      <div class="page-head"><p class="eyebrow">Cooking school</p><h1>Ingredient guide</h1>
        <p class="lead">${list.length} ingredients with English, Hindi and Telugu names, what they are, how to choose and store them, and what to use instead. Tap any ingredient in a recipe to open its card.</p></div>
      <div class="cpick-tools">
        <input class="input" id="isearch" type="search" placeholder="Search in English, हिन्दी or తెలుగు…" aria-label="Search ingredients">
        <div class="chips cpick-regions"><a class="chip ${cat ? '' : 'on'}" href="#/ingredients">All</a>${cats.map((c) => `<a class="chip ${cat === c ? 'on' : ''}" href="#/ingredients?cat=${c}">${esc(CATS[c])}</a>`).join('')}</div>
      </div>
      ${cats.filter((c) => !cat || c === cat).map((c) => `<section class="cpick-region ing-sec"><h2 class="cpick-h">${esc(CATS[c])}</h2>
        <div class="ing-grid">${list.filter((x) => x.cat === c).map(tile).join('')}</div></section>`).join('')}
      <p class="empty small muted" id="inone" hidden>No ingredient matches that search.</p>`,
      mount(root) {
        root.querySelector('#isearch').addEventListener('input', (e) => {
          const q = e.target.value.trim().toLowerCase();
          let shown = 0;
          root.querySelectorAll('.ing-tile').forEach((t) => { const ok = !q || t.dataset.s.includes(q); t.hidden = !ok; if (ok) shown++; });
          root.querySelectorAll('.ing-sec').forEach((s) => { s.hidden = ![...s.querySelectorAll('.ing-tile')].some((t) => !t.hidden); });
          root.querySelector('#inone').hidden = shown > 0;
        });
      },
    };
  };
})();

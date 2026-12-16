/* ==========================================================================
   Chef's library: sauces, gravies, masalas, tadkas, chutneys, pickles, stocks,
   doughs, toppings, sides and the ratios chefs remember. #/chef and #/chef/<id>
   ========================================================================== */
'use strict';
(function () {
  const { esc, rich } = U;
  const CH = DD.CHEF || { sections: [], items: [] };
  const byId = {}; CH.items.forEach((x) => { byId[x.id] = x; });
  const secById = {}; CH.sections.forEach((s) => { secById[s.id] = s; });
  DD.chefById = byId;
  const te = () => S.prefs.lang === 'te';
  const title = (x) => (te() && x.te ? x.te : x.name || x.title);
  const sub = (x) => (te() && x.te ? x.name || x.title : '');

  // Dishes that use a preparation (matched on dish names).
  function dishesFor(x) {
    if (!x.uses) return [];
    const re = new RegExp(x.uses, 'i');
    // vegetarian and egg dishes only, vegetarian first
    return DD.pool().filter((d) => re.test(d.name) && d.vclass !== 'nonveg').sort((a, b) => (a.vclass === 'veg' ? 0 : 1) - (b.vclass === 'veg' ? 0 : 1)).slice(0, 12);
  }

  V.chefLibrary = function () {
    const count = (s) => CH.items.filter((x) => x.s === s.id).length;
    return {
      title: "Chef's library",
      html: `
      <div class="page-head"><p class="eyebrow">Cooking school</p><h1>👨‍🍳 Chef's library</h1>
        <p class="lead">The building blocks that turn a home cook into a great cook. ${CH.items.length} sauces, gravies, masalas, tadkas, chutneys, pickles, stocks, doughs, toppings, sides and the numbers chefs remember, each explained step by step.</p></div>
      <div class="chips chef-jump">${CH.sections.map((s) => `<a class="chip" href="#/chef?s=${s.id}" data-jump="${s.id}">${s.icon} ${esc(title(s))} <span class="muted">${count(s)}</span></a>`).join('')}</div>
      ${CH.sections.map((s) => `
        <section class="chef-sec" id="sec-${s.id}">
          <div class="section-title"><h2>${s.icon} ${esc(title(s))}</h2><span class="line"></span></div>
          ${sub(s) ? `<p class="small muted" style="margin:-8px 0 6px">${esc(sub(s))}</p>` : ''}
          <p class="muted" style="margin:0 0 14px;max-width:760px">${esc(s.intro)}</p>
          <div class="chef-grid">${CH.items.filter((x) => x.s === s.id).map((x) => `
            <a class="chef-tile" href="#/chef/${x.id}"><span class="ico">${x.icon}</span><span class="tx"><b>${esc(title(x))}</b>${sub(x) ? `<small>${esc(sub(x))}</small>` : `<small lang="te">${esc(x.te || '')}</small>`}${x.meta && x.meta[2] ? `<small class="muted">⏱ ${esc(x.meta[2])}</small>` : ''}</span></a>`).join('')}
          </div>
        </section>`).join('')}
      <div class="callout info" style="margin-top:28px"><b>Also in the cooking school</b>
        <div class="chips" style="margin-top:8px"><a class="chip" href="#/learn/fix">🩹 Fix my dish</a><a class="chip" href="#/learn/plating">🎨 Plating like a professional</a><a class="chip" href="#/learn/subs">🔁 Substitutions</a><a class="chip" href="#/ingredients">🥕 Ingredient guide</a></div></div>`,
      mount(root) {
        const qs = new URLSearchParams((location.hash.split('?')[1]) || '');
        const go = (id) => { const el = root.querySelector('#sec-' + id); if (el) el.scrollIntoView({ block: 'start' }); };
        root.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.dataset.jump); }));
        if (qs.get('s')) setTimeout(() => go(qs.get('s')), 50);
      },
    };
  };

  V.chefItem = function (id) {
    const x = byId[id];
    if (!x) return V.notFound();
    const s = secById[x.s] || {};
    const sib = CH.items.filter((y) => y.s === x.s);
    const i = sib.indexOf(x), prev = sib[i - 1], next = sib[i + 1];
    const xm = te() && x.teMeta ? x.teMeta : x.meta, tips = te() && x.teTips ? x.teTips : x.tips;
    const meta = [['🍽️', 'Makes', xm[0]], ['🧊', 'Keeps', xm[1]], ['⏱', 'Time', xm[2]]].filter((m) => m[2]);
    const uses = dishesFor(x);
    const body = x.table
      ? `<div class="panel chef-table-wrap"><table class="chef-table"><tbody>${x.table.map((r) => `<tr><th>${esc(r[0])}</th><td><b>${esc(r[1]).replace(/(\d)°/g, '$1⁠°')}</b></td><td class="muted">${esc(r[2] || '')}</td></tr>`).join('')}</tbody></table></div>`
      : `<div class="chef-body">
          ${x.ing.length ? `<aside class="panel chef-ing"><h2 style="margin-top:0">Ingredients</h2>${V.ingHTML({ ing: x.ing }, 1)}
            <p class="small muted" style="margin:10px 0 0">Tap an underlined ingredient to see what it is.</p></aside>` : ''}
          <div class="chef-method">
            <div class="section-title" style="margin-top:0"><h2>${x.ing.length ? 'Method' : 'The rules'}</h2><span class="line"></span></div>
            <ol class="steps">${(te() && x.teSteps && x.teSteps.length === x.steps.length ? x.teSteps : x.steps).map(([t, txt], n) => `
              <li class="step"><div class="step-n" aria-hidden="true"><span>${n + 1}</span></div>
                <div><h4>${esc(t)}</h4><p>${rich(txt)}</p></div></li>`).join('')}</ol>
          </div>
        </div>`;
    return {
      title: x.name,
      html: `
      <nav class="crumbs small" aria-label="Breadcrumb"><a href="#/learn">Cooking school</a> › <a href="#/chef">Chef's library</a> › <a href="#/chef?s=${x.s}">${esc(title(s))}</a></nav>
      <div class="page-head chef-head"><p class="eyebrow">${s.icon || ''} ${esc(title(s))}</p>
        <h1><span class="chef-ico">${x.icon}</span> ${esc(title(x))}</h1>
        ${sub(x) ? `<p class="chef-sub">${esc(sub(x))}</p>` : `<p class="chef-sub" lang="te">${esc(x.te || '')}</p>`}
        <p class="lead">${esc(te() && x.teWhat ? x.teWhat : x.what)}</p>
        ${meta.length ? `<div class="chef-meta">${meta.map(([ic, l, v]) => `<div><small>${ic} ${l}</small><b>${esc(v)}</b></div>`).join('')}</div>` : ''}
      </div>
      ${body}
      ${tips.length ? `<div class="pro-card tips chef-tips"><h3>💡 Chef's secrets</h3><ul>${tips.map((t) => `<li>${rich(t)}</li>`).join('')}</ul></div>` : ''}
      ${uses.length ? `<div class="section-title"><h2>Use it in</h2><span class="line"></span></div>
        <div class="ing-uses">${uses.map((d) => `<a href="#/dish/${d.id}"><span>${d.emoji}</span>${esc(d.name)}</a>`).join('')}</div>` : ''}
      <div class="lesson-nav" style="margin-top:28px">${prev ? `<a class="btn ghost" href="#/chef/${prev.id}">← ${esc(title(prev))}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/chef/${next.id}">${esc(title(next))} →</a>` : `<a class="btn" href="#/chef">👨‍🍳 Chef's library</a>`}</div>`,
    };
  };
})();

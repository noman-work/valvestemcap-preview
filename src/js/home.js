/* Home: choose a brand and a part, see how many match, go there. Then the brand search and the set builder. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, DEF = 'porsche', make = DEF, mine = null;
  var sm = $('[data-make-select]'), sp = $('[data-part-select]'), go = $('[data-hero-go]');
  function nm() { return A.makeBy[make].n; }
  function finder() {
    var c = sp.value, n = VS.uniq(PRODUCTS.filter(function (p) { return (!mine || p.m.indexOf(mine) > -1) && (c ? p.c === c : mine || p.c !== 'bundles'); })).length, what = c ? VS.CATS[c].nav.toLowerCase() : n === 1 ? 'part' : 'parts';
    go.href = mine ? VS.url('product-tag/' + mine, c ? '?type=' + c : '') : VS.url(c ? 'product-category/' + VS.CATS[c].s : 'shop');
    go.textContent = n ? 'Show ' + n + ' ' + (mine ? A.makeBy[mine].n + ' ' : '') + what : 'No ' + A.makeBy[mine].n + ' ' + what + ': see all parts';
    if (!n) go.href = VS.url('product-tag/' + mine);
  }
  function tiles() {
    $$('[data-spot]').forEach(function (a) {
      var c = a.dataset.spot, p = mine && VS.pick(PRODUCTS, mine, c), any = p || VS.pick(PRODUCTS, DEF, c), im = $('img', a), l = VS.uniq(PRODUCTS.filter(function (x) { return x.c === c && (!p || x.m.indexOf(mine) > -1); }));
      im.src = VS.img(any.i); im.className = 'k-' + any.k; a.href = p ? VS.url('product-tag/' + mine, '?type=' + c) : VS.url('product-category/' + VS.CATS[c].s);
      $('.spot-p', a).textContent = p ? l.length + ' for ' + A.makeBy[mine].n : l.length + (l.length === 1 ? ' design' : ' designs');
    });
  }
  sm.addEventListener('change', function () { A.setMake(sm.value); }); sp.addEventListener('change', finder);

  /* find a brand by name */
  var bf = $('[data-brand-find]'), out = $('[data-brand-out]');
  bf.addEventListener('input', function () {
    var q = bf.value.trim().toLowerCase(), l = q ? MAKES.filter(function (m) { return m.n.toLowerCase().indexOf(q) > -1; }) : []; $('[data-brand-all]').hidden = !!q; out.hidden = !q;
    out.innerHTML = l.length ? '<ul class="make-top">' + l.map(function (m) { return '<li><a href="' + VS.url('product-tag/' + m.s) + '"><strong>' + VS.esc(m.n) + '</strong><span>' + m.k + (m.k === 1 ? ' part' : ' parts') + '</span></a></li>'; }).join('') + '</ul>' : '<p>No brand with that name. Check the spelling, or <a href="' + VS.url('contact-us') + '">ask us</a>.</p>';
  });

  /* set builder */
  var SETS = { 'caps,frames': ['bundle-license-plate-frame-valve-caps', 15], 'frames,bolts': ['bundle-license-plate-frame-bolts', 15], 'keys,frames': ['bundle-license-plate-frame-keychain', 15], 'caps,keys,frames': ['bundle-frame-valve-caps-keychain', 15], 'caps,frames,bolts': ['bundle-frame-valve-caps-bolts', 15], 'keys,frames,bolts': ['bundle-frame-keychain-bolts', 15], 'caps,keys': ['bundle-valve-cap-keychain', 10] }, cur = null;
  function mix() {
    var out = $('[data-mix-out]'), k = $$('.mix-opts input:checked').map(function (i) { return i.value; }), s = SETS[k.join()]; cur = null;
    if (!k.length) { out.innerHTML = '<p>Tick a part to start.</p>'; return; }
    var miss = [], ps = k.map(function (c) { var p = VS.pick(PRODUCTS, make, c); if (!p) { miss.push(VS.CATS[c].one.toLowerCase()); p = VS.pick(PRODUCTS, DEF, c); } return p; }), sum = ps.reduce(function (a, p) { return a + p.p; }, 0), t = s ? Math.round(sum * (100 - s[1]) / 100) : sum;
    var tip = k.length === 1 ? 'Add 1 more part to get a set price.' : k.length === 4 ? 'Sets have 2 or 3 parts. Untick 1 part.' : 'This mix has no set price. Add the plate frame.';
    if (s) cur = { items: ps.map(function (p) { return A.item(p, p.v ? p.v[0] : null); }), off: s[1], name: k.map(function (c, i) { var o = VS.CATS[c].one; return i ? o.toLowerCase() : o; }).join(' + ') };
    out.innerHTML = '<ul class="mix-items">' + ps.map(function (p) { return '<li><a href="' + VS.url('product/' + p.s) + '"><img class="k-' + p.k + '" src="' + VS.img(p.i) + '" alt="" width="360" height="360">' + VS.esc(p.t) + '</a><br>' + VS.money(p.p) + '</li>'; }).join('') + '</ul>' + (miss.length ? '<p class="note">No ' + miss.join(' or ') + ' for ' + VS.esc(nm()) + ', so we show Porsche. You can change it.</p>' : '') +
      (s ? '<div class="mix-sum"><p><strong>' + VS.money(t) + '</strong> <s>' + VS.money(sum) + '</s><br>You save ' + VS.money(sum - t) + '</p><div class="mix-go"><button type="button" class="btn big" data-mix-add>Add set to cart</button><a href="' + VS.url(s[0]) + '">Change the items</a></div></div>' : '<div class="mix-sum"><p><strong>' + VS.money(sum) + '</strong> full price</p><p>' + tip + '</p></div>');
  }
  $$('.mix-opts input').forEach(function (i) { i.addEventListener('change', mix); });
  $('[data-mix-out]').addEventListener('click', function (e) { if (e.target.closest('[data-mix-add]') && cur) A.add(cur.items, 1, cur.off, cur.name); });
  A.on(function (st) { mine = st.make; make = mine || DEF; sm.value = mine || ''; finder(); tiles(); mix(); });
})();

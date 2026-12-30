/* Home: choose a brand and a part, see how many match, go there. Then the brand search. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, DEF = 'porsche', mine = null;
  var sm = $('[data-make-select]'), sp = $('[data-part-select]'), go = $('[data-hero-go]');
  function finder() {
    var c = sp.value, n = VS.uniq(PRODUCTS.filter(function (p) { return (!mine || p.m.indexOf(mine) > -1) && (c ? p.c === c : true); })).length, what = c ? VS.CATS[c].nav.toLowerCase() : n === 1 ? 'part' : 'parts';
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

  A.on(function (st) { mine = st.make; sm.value = mine || ''; finder(); tiles(); });
})();

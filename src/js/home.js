/* Home: pick a make, tap a part, see it in place and buy it. Then the set builder and the best sellers. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, DEF = 'porsche', make = DEF, cat = 'caps';
  var stage = $('[data-stage]'), sel = $('[data-make-select]');
  function nm() { return A.makeBy[make].n; }
  function tabs() {
    $$('[data-spot]').forEach(function (b) {
      var c = b.dataset.spot, p = VS.pick(PRODUCTS, make, c), any = p || VS.pick(PRODUCTS, null, c), im = $('img', b);
      b.setAttribute('aria-pressed', c === cat); b.classList.toggle('none', !p);
      im.src = VS.img(any.i); im.className = 'k-' + any.k; $('.spot-p', b).textContent = p ? VS.money(p.p) : 'Other makes';
    });
  }
  function panel() {
    var p = VS.pick(PRODUCTS, make, cat), c = VS.CATS[cat], box = $('[data-stage-buy]');
    $$('.stage-pic img').forEach(function (i) { i.classList.toggle('on', i.dataset.pic === cat); });
    $('[data-stage-where]').textContent = stage.dataset[cat];
    if (!p) { box.innerHTML = '<div class="sb-txt"><h2>No ' + c.n.toLowerCase() + ' for ' + VS.esc(nm()) + '</h2><p>We have them for other makes.</p></div><a class="btn" href="' + VS.url('product-category/' + c.s) + '">See them all</a>'; return; }
    box.innerHTML = '<a class="sb-pic k-' + p.k + '" href="' + VS.url('product/' + p.s) + '" tabindex="-1" aria-hidden="true"><img src="' + VS.img(p.i) + '" alt="" width="120" height="120"></a><div class="sb-txt"><h2><a href="' + VS.url('product/' + p.s) + '">' + VS.esc(p.t) + '</a></h2><p class="price">' + VS.priceHtml(p) + (p.pop && p.pop < 21 ? ' <span class="sb-best">Best seller</span>' : '') + '</p></div>' +
      (p.v ? '<a class="btn" href="' + VS.url('product/' + p.s) + '">Choose options</a>' : '<button type="button" class="btn" data-add="' + p.id + '">Add to cart</button>');
  }
  function all() {
    tabs(); panel(); sel.value = make; var m = A.makeBy[make], go = $('[data-hero-go]');
    go.href = VS.url('product-tag/' + make); go.textContent = m.k === 1 ? 'Show the ' + m.n + ' part' : 'Show all ' + m.k + ' ' + m.n + ' parts';
    $$('[data-quick]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.quick === make); });
  }
  sel.addEventListener('change', function () { if (sel.value) A.setMake(sel.value); });
  $$('[data-quick]').forEach(function (b) { b.addEventListener('click', function () { A.setMake(b.dataset.quick); }); });
  $$('[data-spot]').forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.spot; tabs(); panel(); }); });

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
  A.on(function (st) { make = st.make || DEF; all(); mix(); });
})();

/* Bundle builder. Same sets and discounts as the live site: choose an item for each part, then add the set. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-builder]'); if (!box) return;
  var B = JSON.parse(box.dataset.builder), M = VS.money, touched = false, slots = B.cats.map(function () { return { p: null, v: null, open: false }; });
  function start(mk) { slots.forEach(function (s, i) { s.p = VS.pick(PRODUCTS, mk, B.cats[i]) || VS.pick(PRODUCTS, 'bmw', B.cats[i]) || VS.pick(PRODUCTS, null, B.cats[i]); if (i && B.cats[i] === B.cats[0]) { var o = PRODUCTS.filter(function (p) { return p.c === B.cats[i] && p.m[0] === s.p.m[0] && p.id !== s.p.id; })[0]; if (o) s.p = o; } s.v = s.p.v ? s.p.v[0] : null; }); }
  function price(s) { return s.v ? s.v[1] : s.p.p; }
  function draw(focus) {
    $('[data-b-slots]').innerHTML = slots.map(function (s, i) {
      var p = s.p, n = VS.CATS[B.cats[i]].one + (B.cats[0] === B.cats[1] ? ' ' + (i + 1) : '');
      return '<li class="b-slot" data-i="' + i + '"><div class="b-pic k-' + (s.v ? s.v[4] : p.k) + '"><img src="' + VS.img(s.v ? s.v[3] : p.i) + '" alt="" width="360" height="360"></div><div><h2>' + n + '</h2><h3>' + VS.esc(p.t) + '</h3><p class="price">' + M(price(s)) + '</p>' +
        (p.v ? '<label class="field"><span>' + VS.esc(p.a.map(function (a) { return a.n; }).join(', ')) + '</span><select data-bv>' + p.v.map(function (v, j) { return '<option value="' + j + '"' + (v === s.v ? ' selected' : '') + '>' + VS.esc(v[0].join(', ').replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames')) + ', ' + M(v[1]) + '</option>'; }).join('') + '</select></label>' : '') +
        '<p class="b-actions"><button type="button" class="btn small ghost" data-b-open aria-expanded="' + s.open + '">' + (s.open ? 'Close the list' : 'Change item') + '</button></p></div>' +
        (s.open ? '<div class="b-pick"><label class="field"><span>Search by brand or finish</span><input type="search" data-bq value="' + VS.esc(s.q || '') + '" autocomplete="off"></label><div class="b-res">' + res(i) + '</div></div>' : '') + '</li>';
    }).join('');
    var f = slots.reduce(function (a, s) { return a + price(s); }, 0), t = Math.round(f * (100 - B.off) / 100);
    $('[data-b-sum]').innerHTML = '<p class="sum-row"><span>Items</span><span>' + M(f) + '</span></p><p class="sum-row"><span>' + B.off + '% off</span><span>−' + M(f - t) + '</span></p><p class="sum-row"><span>Shipping</span><span>Free</span></p><p class="sum-row total"><span>Set price</span><span>' + M(t) + '</span></p><button type="button" class="btn big" data-b-add>Add set to cart</button>';
    if (focus) { var el = $(focus); if (el) el.focus(); }
  }
  function res(i) { var l = A.search(slots[i].q || '', PRODUCTS.filter(function (p) { return p.c === B.cats[i]; })), mk = A.st().make; l = l.slice().sort(function (a, b) { return (b.m.indexOf(mk) > -1) - (a.m.indexOf(mk) > -1); }); return l.length ? l.slice(0, 60).map(function (p) { return '<button type="button" data-bp="' + p.id + '"><img class="k-' + p.k + '" src="' + VS.img(p.i) + '" alt="" width="56" height="56" loading="lazy"><span>' + VS.esc(p.t) + '<br>' + (p.hi > p.p ? 'from ' : '') + M(p.p) + '</span></button>'; }).join('') : '<p>Nothing found. Try a brand, such as Audi.</p>'; }
  box.addEventListener('click', function (e) {
    var li = e.target.closest('[data-i]'), i = li && +li.dataset.i;
    if (e.target.closest('[data-b-open]')) { slots.forEach(function (s, j) { s.open = j === i && !s.open; }); draw('[data-i="' + i + '"] ' + (slots[i].open ? '[data-bq]' : '[data-b-open]')); }
    var b = e.target.closest('[data-bp]'); if (b) { touched = true; var p = A.byId[b.dataset.bp]; slots[i] = { p: p, v: p.v ? p.v[0] : null, open: false }; draw('[data-i="' + i + '"] [data-b-open]'); }
    if (e.target.closest('[data-b-add]')) A.add(slots.map(function (s) { return A.item(s.p, s.v); }), 1, B.off, B.name);
  });
  box.addEventListener('input', function (e) { if (!e.target.matches('[data-bq]')) return; var li = e.target.closest('[data-i]'), i = +li.dataset.i; slots[i].q = e.target.value; $('.b-res', li).innerHTML = res(i); });
  box.addEventListener('change', function (e) { if (!e.target.matches('[data-bv]')) return; touched = true; var i = +e.target.closest('[data-i]').dataset.i; slots[i].v = slots[i].p.v[+e.target.value]; draw('[data-i="' + i + '"] [data-bv]'); });
  var last; A.on(function (st) { if (!touched && last !== (st.make || 'bmw')) { last = st.make || 'bmw'; start(last); draw(); } });
})();

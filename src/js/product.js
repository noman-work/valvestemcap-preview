/* Product page: options, photo, price, add to cart. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-pdp]'); if (!box) return;
  var p = A.byId[+box.dataset.pdp], main = $('[data-gal-main]'), f = $('[data-buy]'), sel = (p.a || []).map(function () { return ''; });
  function photo(id, k) { $('img', main).src = VS.img(id, 1); main.className = 'gal-main k-' + k; $$('[data-gal]').forEach(function (b) { b.toggleAttribute('aria-current', b.dataset.gal === String(id)); }); }
  $$('[data-gal]').forEach(function (b) { b.addEventListener('click', function () { photo(b.dataset.gal, b.dataset.k); }); });
  function found() { return (p.v || []).filter(function (v) { return sel.every(function (s, i) { return !s || v[0][i] === s; }); }); }
  function done() { return sel.every(Boolean); }
  function upd(swap) {
    var l = found(), n = $('[data-opt-name]'), ci = (p.a || []).findIndex(function (a) { return a.n === 'Color'; }); if (n) n.textContent = sel[ci] || '';
    if (l.length) { var lo = Math.min.apply(0, l.map(function (v) { return v[1]; })), hi = Math.max.apply(0, l.map(function (v) { return v[1]; })); $('[data-price]').innerHTML = VS.priceHtml({ p: lo, hi: hi, r: lo === hi ? l[0][2] : lo }); if (swap && p.c !== 'bundles') photo(l[0][3], l[0][4]); }
    $('[data-err]').textContent = '';
  }
  f.addEventListener('change', function (e) { var t = e.target; if (t.name && /^o\d/.test(t.name)) { sel[+t.name.slice(1)] = t.value; upd(true); } if (t.dataset.opt) { sel[+t.dataset.opt] = t.value; upd(true); } });
  /* quantity and style start on the first choice; people choose the color and make */
  (p.a || []).forEach(function (a, i) { if (a.n === 'Quantity' || a.n === 'Style' && p.c === 'hangers') { sel[i] = a.o[0]; $$('[name="o' + i + '"]')[0].checked = true; } });
  A.on(function (st) { (p.a || []).forEach(function (a, i) { if (a.n === 'Make' && !sel[i] && st.make) { var n = A.makeBy[st.make].n; if (a.o.indexOf(n) > -1) { sel[i] = n; $('[data-opt="' + i + '"]').value = n; } } }); });
  if (p.a) upd(false);
  var q = f.elements.qty; $$('[data-q]', f).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(99, (+q.value || 1) + +b.dataset.q)); }); });
  f.noValidate = true;
  f.addEventListener('submit', function (e) { e.preventDefault(); if (p.a && !done()) { var miss = p.a[sel.indexOf('')].n.toLowerCase(); $('[data-err]').textContent = 'Choose a ' + miss + ' first.'; var i = sel.indexOf(''), el = $('[data-opt="' + i + '"],[name="o' + i + '"]', f); el.focus(); return; } A.add([A.item(p, p.a ? found()[0] : null)], Math.max(1, Math.min(99, parseInt(q.value, 10) || 1))); });
})();

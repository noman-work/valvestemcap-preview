/* Product page: options, photo, price, add to cart. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-pdp]'); if (!box) return;
  var p = A.byId[+box.dataset.pdp], main = $('[data-gal-main]'), f = $('[data-buy]'), sel = (p.a || []).map(function () { return ''; });
  function photo(id, k) { $('img', main).src = VS.img(id, k === 'c' ? 'm' : 1); main.className = 'gal-main k-' + k; $$('[data-gal]').forEach(function (b) { b.toggleAttribute('aria-current', b.dataset.gal === String(id) && b.dataset.k === k); }); }
  $$('[data-gal]').forEach(function (b) { b.addEventListener('click', function () { photo(b.dataset.gal, b.dataset.k); }); });
  function found() { return (p.v || []).filter(function (v) { return sel.every(function (s, i) { return !s || v[0][i] === s; }); }); }
  function done() { return sel.every(Boolean); }
  function upd(swap) {
    var l = found(), n = $('[data-opt-name]'), ci = (p.a || []).findIndex(function (a) { return a.n === 'Color'; }); if (n) n.textContent = sel[ci] || '';
    if (l.length) { var lo = Math.min.apply(0, l.map(function (v) { return v[1]; })), hi = Math.max.apply(0, l.map(function (v) { return v[1]; })); var h = VS.priceHtml({ p: lo, hi: hi, r: lo === hi ? l[0][2] : lo }); $$('[data-price]').forEach(function (e) { e.innerHTML = h; }); var sv = $('[data-saving]'), d = lo === hi ? l[0][2] - lo : 0; if (sv) sv.textContent = d > 0 ? 'You save ' + VS.money(d) : ''; if (swap) photo(l[0][3], l[0][4]); }
    $('[data-err]').textContent = ''; set();
  }
  function cur() { return A.item(p, p.a ? found()[0] : null); }
  /* deals under the button: pick 1, add it with 1 tap */
  var deal = 0;
  function set() {
    var b = $('[data-set]'); if (!b) return; var l = A.offers(cur()); b.hidden = !l.length; if (!l.length) return; if (deal >= l.length) deal = 0;
    var one = l.length === 1, foc = b.contains(document.activeElement) && document.activeElement.name === 'deal';
    b.innerHTML = '<fieldset><legend>' + (one ? 'Buy 2 and pay ' + l[0].off + '% less' : 'Buy together and save') + '</legend><div class="deals">' + l.map(function (o, i) {
      return '<label class="deal' + (one ? ' one' : '') + '"><input type="radio" name="deal" value="' + i + '"' + (i === deal ? ' checked' : '') + '><span class="deal-pics">' + o.items.map(function (x) { return '<span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.img) + '" alt="" width="64" height="64"></span>'; }).join('') + '</span><span class="deal-txt"><strong>' + VS.esc(o.name) + '</strong><span>' + o.off + '% off, save ' + VS.money(o.full - o.now) + '</span></span><span class="deal-price"><strong>' + VS.money(o.now) + '</strong><s><span class="vh">Old price </span>' + VS.money(o.full) + '</s></span></label>';
    }).join('') + '</div></fieldset><button type="button" class="btn dark" data-set-add>Add deal to cart, <span data-deal-p>' + VS.money(l[deal].now) + '</span></button>';
    if (foc) $$('[name="deal"]', b)[deal].focus();
  }
  document.addEventListener('change', function (e) { if (e.target.name === 'deal') { deal = +e.target.value; $('[data-deal-p]').textContent = VS.money(A.offers(cur())[deal].now); } });
  f.addEventListener('change', function (e) { var t = e.target; if (t.name && /^o\d/.test(t.name)) { sel[+t.name.slice(1)] = t.value; upd(true); } if (t.dataset.opt) { sel[+t.dataset.opt] = t.value; upd(true); } });
  /* quantity and style start on the first choice; people choose the color and make */
  (p.a || []).forEach(function (a, i) { if (a.n === 'Quantity' || a.n === 'Style' && p.c === 'hangers') { sel[i] = a.o[0]; $$('[name="o' + i + '"]')[0].checked = true; } });
  /* the choice made on the card comes along in the link */
  var pre = p.a && p.a.length === 1 && p.v[+new URLSearchParams(location.search).get('o')], had = /[?&]o=\d/.test(location.search) && pre;
  if (had) { sel[0] = pre[0][0]; $$('[name="o0"]').forEach(function (r) { r.checked = r.value === sel[0]; }); }
  A.on(function (st) { (p.a || []).forEach(function (a, i) { if (a.n === 'Make' && !sel[i] && st.make) { var n = A.makeBy[st.make].n; if (a.o.indexOf(n) > -1) { sel[i] = n; $('[data-opt="' + i + '"]').value = n; } } }); });
  if (p.a) upd(!!had); else set();
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-set-add]')) return; if (p.a && !done()) { f.requestSubmit(); f.scrollIntoView({ block: 'center' }); return; } var o = A.offers(cur())[deal]; A.add(o.items, 1, o.off, o.name); });
  /* phone: keep the buy button in reach once the main one is off screen */
  var bar = $('[data-buybar]'), mainBtn = $('.grow', f); if (bar && window.IntersectionObserver) { new IntersectionObserver(function (es) { var r = es[0]; bar.classList.toggle('show', !r.isIntersecting); }).observe(mainBtn); $('button', bar).addEventListener('click', function () { f.requestSubmit(); if (p.a && !done()) f.scrollIntoView({ block: 'center' }); }); }
  var q = f.elements.qty; $$('[data-q]', f).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(99, (+q.value || 1) + +b.dataset.q)); }); });
  f.noValidate = true;
  f.addEventListener('submit', function (e) { e.preventDefault(); if (p.a && !done()) { var miss = p.a[sel.indexOf('')].n.toLowerCase().replace('make', 'brand'); $('[data-err]').textContent = 'Choose a ' + miss + ' first.'; var i = sel.indexOf(''), el = $('[data-opt="' + i + '"],[name="o' + i + '"]', f); el.focus(); return; } A.add([A.item(p, p.a ? found()[0] : null)], Math.max(1, Math.min(99, parseInt(q.value, 10) || 1))); });
})();

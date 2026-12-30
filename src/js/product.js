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
  /* deals under the button: pick 1, change the other items if you like, add it with 1 tap */
  var deal = 0, own = {}, slot = 1, shown = 40;
  function list() { return A.offers(cur(), own); }
  function vary(q, x, i) { /* color or amount of a second item */
    if (!q.v || q.a.length !== 1) return '';
    return '<select data-deal-v="' + i + '" aria-label="' + VS.esc(q.a[0].n) + ' of ' + VS.esc(q.t) + '">' + q.v.map(function (v, n) { return '<option value="' + n + '"' + (A.item(q, v).vt === x.vt ? ' selected' : '') + '>' + VS.esc(v[0][0].replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames')) + '</option>'; }).join('') + '</select>';
  }
  function set() {
    var b = $('[data-set]'); if (!b) return; var l = list(); b.hidden = !l.length; if (!l.length) return;
    var one = l.length === 1, foc = b.contains(document.activeElement) && document.activeElement.name === 'deal';
    b.innerHTML = '<fieldset><legend>' + (one ? 'Buy 2 and pay ' + l[0].off + '% less' : 'Buy together and save') + '</legend><div class="deals">' + l.map(function (o, i) {
      return '<div class="deal-w' + (i === deal ? ' on' : '') + '"><label class="deal' + (one ? ' one' : '') + '"><input type="radio" name="deal" value="' + i + '"' + (i === deal ? ' checked' : '') + '><span class="deal-pics">' + o.items.map(function (x) { return '<span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.img) + '" alt="" width="64" height="64"></span>'; }).join('') + '</span><span class="deal-txt"><strong>' + VS.esc(o.name) + '</strong><span>' + o.off + '% off, save ' + VS.money(o.full - o.now) + '</span></span><span class="deal-price"><strong>' + VS.money(o.now) + '</strong><s><span class="vh">Old price </span>' + VS.money(o.full) + '</s></span></label>' +
        (i === deal ? '<ul class="deal-own">' + o.items.map(function (x, n) { if (!n) return ''; var q = A.byId[x.id], same = x.id === p.id; return '<li><span>' + (o.items.length === 2 && q.c === p.c ? 'Second one: ' : '') + '<strong>' + VS.esc(q.t) + '</strong></span>' + (same && !own[i] ? '' : vary(q, x, n)) + '<button type="button" class="btn small ghost" data-deal-pick="' + n + '" aria-label="Choose a different design in place of ' + VS.esc(q.t) + '">' + (q.c === p.c ? 'Choose another brand' : 'Change') + '</button></li>'; }).join('') + '</ul>' : '') + '</div>';
    }).join('') + '</div></fieldset><button type="button" class="btn dark" data-set-add>Add deal to cart, <span data-deal-p>' + VS.money(l[deal].now) + '</span></button>';
    if (foc) $$('[name="deal"]', b)[deal].focus();
  }
  function put(q, v) { (own[deal] = own[deal] || {})[slot] = A.item(q, v); set(); }
  /* the panel with every design for 1 place in the deal */
  var pk = $('#pickdeal'), ps = $('[data-pk-brand]'), pl = $('[data-pk-list]');
  function choices() {
    var c = A.byId[list()[deal].items[slot].id].c, l = PRODUCTS.filter(function (x) { return x.c === c && x.f !== 'refill' && !(x.a && x.a.length > 1); }), b = ps.value;
    if (b) l = l.filter(function (x) { return b === '-' ? !x.m.length : x.m.indexOf(b) > -1; });
    return l.sort(function (x, y) { return (x.pop || 99) - (y.pop || 99) || y.id - x.id; });
  }
  function fill() {
    var l = choices(), now = list()[deal].items[slot].id;
    pl.innerHTML = l.slice(0, shown).map(function (x) { return '<li><button type="button" data-pk="' + x.id + '"' + (x.id === now ? ' aria-current="true"' : '') + '><span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.i) + '" alt="" width="90" height="90" loading="lazy"></span><span>' + VS.esc(x.t) + '</span><strong>' + VS.money(x.p) + '</strong></button></li>'; }).join('');
    $('[data-pk-more]').hidden = l.length <= shown;
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-deal-pick]'); if (o) {
      slot = +o.dataset.dealPick; shown = 40; ps.value = ''; var c = A.byId[list()[deal].items[slot].id].c, has = {}; PRODUCTS.forEach(function (x) { if (x.c === c) { if (!x.m.length) has['-'] = 1; x.m.forEach(function (m) { has[m] = 1; }); } });
      ps.innerHTML = '<option value="">All brands</option>' + MAKES.filter(function (m) { return has[m.s]; }).map(function (m) { return '<option value="' + m.s + '">' + VS.esc(m.n) + '</option>'; }).join('') + (has['-'] ? '<option value="-">Other designs</option>' : '');
      $('h2', pk).textContent = 'Choose ' + VS.CATS[c].nav.toLowerCase(); fill(); A.open('pickdeal'); pk.scrollTop = 0; return;
    }
    var k = e.target.closest('[data-pk]'); if (k) { var q = A.byId[k.dataset.pk], n = slot; put(q, q.v ? q.v[0] : null); A.close(pk, function () { var t = $('[data-deal-pick="' + n + '"]'); if (t) t.focus({ preventScroll: true }); }); }
    if (e.target.closest('[data-pk-more]')) { shown += 40; fill(); }
  });
  if (ps) ps.addEventListener('change', function () { shown = 40; fill(); });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'deal') { deal = +e.target.value; set(); }
    if (e.target.dataset.dealV) { slot = +e.target.dataset.dealV; var q = A.byId[list()[deal].items[slot].id]; put(q, q.v[+e.target.value]); var s = $('[data-deal-v="' + slot + '"]'); if (s) s.focus({ preventScroll: true }); }
  });
  f.addEventListener('change', function (e) { var t = e.target; if (t.name && /^o\d/.test(t.name)) { sel[+t.name.slice(1)] = t.value; upd(true); } if (t.dataset.opt) { sel[+t.dataset.opt] = t.value; upd(true); } });
  /* quantity and style start on the first choice; people choose the color and make */
  (p.a || []).forEach(function (a, i) { if (a.n === 'Quantity' || a.n === 'Style' && p.c === 'hangers') { sel[i] = a.o[0]; $$('[name="o' + i + '"]')[0].checked = true; } });
  /* the choice made on the card comes along in the link */
  var pre = p.a && p.a.length === 1 && p.v[+new URLSearchParams(location.search).get('o')], had = /[?&]o=\d/.test(location.search) && pre;
  if (had) { sel[0] = pre[0][0]; $$('[name="o0"]').forEach(function (r) { r.checked = r.value === sel[0]; }); }
  A.on(function (st) { (p.a || []).forEach(function (a, i) { if (a.n === 'Make' && !sel[i] && st.make) { var n = A.makeBy[st.make].n; if (a.o.indexOf(n) > -1) { sel[i] = n; $('[data-opt="' + i + '"]').value = n; } } }); });
  if (p.a) upd(!!had); else set();
  document.addEventListener('click', function (e) { if (!e.target.closest('[data-set-add]')) return; if (p.a && !done()) { f.requestSubmit(); f.scrollIntoView({ block: 'center' }); return; } var o = list()[deal]; A.add(o.items, 1, o.off, o.name); });
  /* phone: keep the buy button in reach once the main one is off screen */
  var bar = $('[data-buybar]'), mainBtn = $('.grow', f); if (bar && window.IntersectionObserver) { new IntersectionObserver(function (es) { var r = es[0]; bar.classList.toggle('show', !r.isIntersecting); }).observe(mainBtn); $('button', bar).addEventListener('click', function () { f.requestSubmit(); if (p.a && !done()) f.scrollIntoView({ block: 'center' }); }); }
  var q = f.elements.qty; $$('[data-q]', f).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(99, (+q.value || 1) + +b.dataset.q)); }); });
  f.noValidate = true;
  f.addEventListener('submit', function (e) { e.preventDefault(); if (p.a && !done()) { var miss = p.a[sel.indexOf('')].n.toLowerCase().replace('make', 'brand'); $('[data-err]').textContent = 'Choose a ' + miss + ' first.'; var i = sel.indexOf(''), el = $('[data-opt="' + i + '"],[name="o' + i + '"]', f); el.focus(); return; } A.add([A.item(p, p.a ? found()[0] : null)], Math.max(1, Math.min(99, parseInt(q.value, 10) || 1))); });
})();

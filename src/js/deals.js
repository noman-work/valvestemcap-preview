/* The "Buy together and save" box. Used on the product page and on the cart page.
   o.box: element, o.item(): the item the deals are for, o.get(deal): the button was pressed,
   o.top(): extra html above the deals, o.btn(deal, number): { t: button text, off: true to disable, note: small text } */
APP.dealBox = function (o) {
  var A = APP, $ = A.$, $$ = A.$$, b, deal = 0, own = {}, slot = 1, shown = 40, pk = $('#pickdeal'), ps = $('[data-pk-brand]'), pl = $('[data-pk-list]');
  function list() { var it = o.item(); return it ? A.offers(it, own) : []; }
  function vary(q, x, i) { /* color or amount of a second item */
    if (!q.v || q.a.length !== 1) return '';
    return '<select data-deal-v="' + i + '" aria-label="' + VS.esc(q.a[0].n) + ' of ' + VS.esc(q.t) + '">' + q.v.map(function (v, n) { return '<option value="' + n + '"' + (A.item(q, v).vt === x.vt ? ' selected' : '') + '>' + VS.esc(v[0][0].replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames')) + '</option>'; }).join('') + '</select>';
  }
  function draw() {
    b = o.box; var l = list(); b.hidden = !l.length; if (!l.length) { b.innerHTML = ''; return; } if (deal >= l.length) deal = 0;
    var base = A.byId[o.item().id], one = l.length === 1, foc = b.contains(document.activeElement) && document.activeElement.name === 'deal', bt = o.btn(l[deal], deal);
    b.innerHTML = '<fieldset><legend>' + (one ? 'Buy 2 and pay ' + l[0].off + '% less' : 'Buy together and save') + '</legend>' + (o.top ? o.top() : '') + '<div class="deals">' + l.map(function (d, i) {
      return '<div class="deal-w' + (i === deal ? ' on' : '') + '"><label class="deal' + (one ? ' one' : '') + '"><input type="radio" name="deal" value="' + i + '"' + (i === deal ? ' checked' : '') + '><span class="deal-pics">' + d.items.map(function (x) { return '<span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.img) + '" alt="" width="64" height="64"></span>'; }).join('') + '</span><span class="deal-txt"><strong>' + VS.esc(d.name) + '</strong><span>' + d.off + '% off, save ' + VS.money(d.full - d.now) + '</span></span><span class="deal-price"><strong>' + VS.money(d.now) + '</strong><s><span class="vh">Old price </span>' + VS.money(d.full) + '</s></span></label>' +
        (i === deal ? '<ul class="deal-own">' + d.items.map(function (x, n) { if (!n) return ''; var q = A.byId[x.id], same = x.id === base.id; return '<li><span>' + (d.items.length === 2 && q.c === base.c ? 'Second one: ' : '') + '<strong>' + VS.esc(q.t) + '</strong></span>' + (same && !own[i] ? '' : vary(q, x, n)) + '<button type="button" class="btn small ghost" data-deal-pick="' + n + '" aria-label="Choose a different design in place of ' + VS.esc(q.t) + '">' + (q.c === base.c ? 'Choose another brand' : 'Change') + '</button></li>'; }).join('') + '</ul>' : '') + '</div>';
    }).join('') + '</div></fieldset><button type="button" class="btn dark" data-set-add' + (bt.off ? ' disabled' : '') + '>' + bt.t + (bt.off ? '' : ', <span data-deal-p>' + VS.money(l[deal].now) + '</span>') + '</button>' + (bt.note ? '<p class="deal-note">' + bt.note + '</p>' : '');
    if (foc) $$('[name="deal"]', b)[deal].focus({ preventScroll: true });
  }
  function put(q, v) { (own[deal] = own[deal] || {})[slot] = A.item(q, v); draw(); }
  /* the panel with every design for 1 place in the deal */
  function choices() {
    var c = A.byId[list()[deal].items[slot].id].c, l = PRODUCTS.filter(function (x) { return x.c === c && x.f !== 'refill' && !(x.a && x.a.length > 1); }), m = ps.value;
    if (m) l = l.filter(function (x) { return m === '-' ? !x.m.length : x.m.indexOf(m) > -1; });
    return l.sort(function (x, y) { return (x.pop || 99) - (y.pop || 99) || y.id - x.id; });
  }
  function fill() {
    var l = choices(), now = list()[deal].items[slot].id;
    pl.innerHTML = l.slice(0, shown).map(function (x) { return '<li><button type="button" data-pk="' + x.id + '"' + (x.id === now ? ' aria-current="true"' : '') + '><span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.i) + '" alt="" width="90" height="90" loading="lazy"></span><span>' + VS.esc(x.t) + '</span><strong>' + VS.money(x.p) + '</strong></button></li>'; }).join('');
    $('[data-pk-more]').hidden = l.length <= shown;
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-deal-pick]'); if (t) {
      slot = +t.dataset.dealPick; shown = 40; ps.value = ''; var c = A.byId[list()[deal].items[slot].id].c, has = {}; PRODUCTS.forEach(function (x) { if (x.c === c) { if (!x.m.length) has['-'] = 1; x.m.forEach(function (m) { has[m] = 1; }); } });
      ps.innerHTML = '<option value="">All brands</option>' + MAKES.filter(function (m) { return has[m.s]; }).map(function (m) { return '<option value="' + m.s + '">' + VS.esc(m.n) + '</option>'; }).join('') + (has['-'] ? '<option value="-">Other designs</option>' : '');
      $('h2', pk).textContent = 'Choose ' + VS.CATS[c].nav.toLowerCase(); fill(); A.open('pickdeal'); pk.scrollTop = 0; return;
    }
    var k = e.target.closest('[data-pk]'); if (k) { var q = A.byId[k.dataset.pk], n = slot; put(q, q.v ? q.v[0] : null); A.close(pk, function () { var f = $('[data-deal-pick="' + n + '"]'); if (f) f.focus({ preventScroll: true }); }); }
    if (e.target.closest('[data-pk-more]')) { shown += 40; fill(); }
    if (e.target.closest('[data-set-add]')) o.get(list()[deal]);
  });
  ps.addEventListener('change', function () { shown = 40; fill(); });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'deal') { deal = +e.target.value; draw(); }
    if (e.target.dataset.dealV) { slot = +e.target.dataset.dealV; var q = A.byId[list()[deal].items[slot].id]; put(q, q.v[+e.target.value]); var s = $('[data-deal-v="' + slot + '"]'); if (s) s.focus({ preventScroll: true }); }
  });
  return { draw: draw, reset: function (n, items) { deal = n || 0; own = items || {}; } };
};

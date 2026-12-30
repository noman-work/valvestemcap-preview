/* The "Buy together and save" box. Used on the product page, in the side cart and on the cart page.
   o.box: element, o.item(): the item the deals are for, o.get(deal): the button was pressed,
   o.top(): extra html above the deals, o.btn(deal, number): { t: button text, off: true to disable, note: small text } */
APP.dealBox = function (o) {
  var me = {}, name = 'deal' + (APP.boxes = (APP.boxes || 0) + 1), A = APP, $ = A.$, $$ = A.$$, b, deal = 0, own = {}, slot = 1, shown = 40, pk = $('#pickdeal'), ps = $('[data-pk-brand]'), pl = $('[data-pk-list]');
  function list() { var it = o.item(); return it ? A.offers(it, own) : []; }
  function vary(q, x, i) { /* color or amount of a second item */
    if (!q.v || q.a.length !== 1) return '';
    return '<select data-deal-v="' + i + '" aria-label="' + VS.esc(q.a[0].n) + ' of ' + VS.esc(q.t) + '">' + q.v.map(function (v, n) { return '<option value="' + n + '"' + (A.item(q, v).vt === x.vt ? ' selected' : '') + '>' + VS.esc(v[0][0].replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames')) + '</option>'; }).join('') + '</select>';
  }
  function draw() {
    b = o.box; var l = list(); b.hidden = !l.length; if (!l.length) { b.innerHTML = ''; return; } if (deal >= l.length) deal = 0;
    var base = A.byId[o.item().id], one = l.length === 1, foc = b.contains(document.activeElement) && document.activeElement.name === name, bt = o.btn(l[deal], deal),
      go = '<button type="button" class="btn dark" data-set-add' + (bt.off ? ' disabled' : '') + '>' + bt.t + (bt.off ? '' : ', <span data-deal-p>' + VS.money(l[deal].now) + '</span>') + '</button>' + (bt.note ? '<p class="deal-note">' + bt.note + '</p>' : '');
    b.innerHTML = '<fieldset><legend>' + (one ? 'Buy 2 and pay ' + l[0].off + '% less' : 'Buy together and save') + '</legend>' + (o.top ? o.top() : '') + '<div class="deals">' + l.map(function (d, i) {
      return '<div class="deal-w' + (i === deal ? ' on' : '') + '"><label class="deal' + (one ? ' one' : '') + '"><input type="radio" data-deal name="' + name + '" value="' + i + '"' + (i === deal ? ' checked' : '') + '><span class="deal-pics">' + d.items.map(function (x) { return '<span class="line-pic k-' + x.k + '"><img src="' + VS.img(x.img) + '" alt="" width="64" height="64" loading="lazy"></span>'; }).join('') + '</span><span class="deal-txt"><strong>' + VS.esc(d.name) + '</strong><span>' + d.off + '% off, save ' + VS.money(d.full - d.now) + '</span></span><span class="deal-price"><strong>' + VS.money(d.now) + '</strong><s><span class="vh">Old price </span>' + VS.money(d.full) + '</s></span></label>' +
        (i === deal ? '<ul class="deal-own">' + d.items.map(function (x, n) { if (!n) return ''; var q = A.byId[x.id], same = x.id === base.id; return '<li><span>' + (d.items.length === 2 && q.c === base.c ? 'Second one: ' : '') + '<strong>' + VS.esc(q.t) + '</strong></span>' + (same && !own[i] ? '' : vary(q, x, n)) + '<button type="button" class="btn small ghost" data-deal-pick="' + n + '" aria-label="Choose a different design in place of ' + VS.esc(q.t) + '">' + (q.c === base.c ? 'Choose another brand' : 'Change') + '</button></li>'; }).join('') + '</ul>' + (o.inside ? '<div class="deal-go">' + go + '</div>' : '') : '') + '</div>';
    }).join('') + '</div></fieldset>' + (o.inside ? '' : go);
    if (foc) $$('[data-deal]', b)[deal].focus({ preventScroll: true });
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
    var t = e.target.closest('[data-deal-pick]'); if (t && b && b.contains(t)) {
      A.picker = me;
      slot = +t.dataset.dealPick; shown = 40; ps.value = ''; var c = A.byId[list()[deal].items[slot].id].c, has = {}; PRODUCTS.forEach(function (x) { if (x.c === c) { if (!x.m.length) has['-'] = 1; x.m.forEach(function (m) { has[m] = 1; }); } });
      ps.innerHTML = '<option value="">All brands</option>' + MAKES.filter(function (m) { return has[m.s]; }).map(function (m) { return '<option value="' + m.s + '">' + VS.esc(m.n) + '</option>'; }).join('') + (has['-'] ? '<option value="-">Other designs</option>' : '');
      $('h2', pk).textContent = 'Choose ' + VS.CATS[c].nav.toLowerCase(); fill(); A.open('pickdeal', true); pk.scrollTop = 0; return;
    }
    var g = e.target.closest('[data-set-add]'); if (g && b && b.contains(g)) o.get(list()[deal]);
    if (A.picker !== me) return;
    var k = e.target.closest('[data-pk]'); if (k) { var q = A.byId[k.dataset.pk], n = slot; put(q, q.v ? q.v[0] : null); A.close(pk, function () { var f = $('[data-deal-pick="' + n + '"]', b); if (f) f.focus({ preventScroll: true }); }); }
    if (e.target.closest('[data-pk-more]')) { shown += 40; fill(); }
  });
  ps.addEventListener('change', function () { if (A.picker !== me) return; shown = 40; fill(); });
  document.addEventListener('change', function (e) {
    if (!b || !b.contains(e.target)) return;
    if (e.target.name === name) { deal = +e.target.value; draw(); }
    if (e.target.dataset.dealV) { slot = +e.target.dataset.dealV; var q = A.byId[list()[deal].items[slot].id]; put(q, q.v[+e.target.value]); var s = $('[data-deal-v="' + slot + '"]', b); if (s) s.focus({ preventScroll: true }); }
  });
  me.draw = draw; me.reset = function (n, items) { deal = n || 0; own = items || {}; }; return me;
};

/* A cart with its items, all deals and the total. The side cart and the cart page both use it.
   cp: element, frame(): the empty layout, foot(): total and buttons, empty: html for an empty cart */
APP.cartView = function (cp, frame, foot, empty) {
  var A = APP, $ = A.$, M = VS.money, last;
  var pick = null, deals = null, same = function (a, b) { return a.id === b.id && a.vt === b.vt; };
  function open() { return A.st().cart.filter(function (l) { return A.offers(l.items[0]).length; }); }
  function line() { return A.st().cart.filter(function (l) { return l.key === pick; })[0]; }
  function dealOf(l) { return l.off ? A.offers(l.items[0]).findIndex(function (d) { return d.name === l.name; }) : -1; }
  /* start with what is already in the cart: the deal itself, or single items that can go in a deal together */
  function choose(key) {
    pick = key; var l = line(), at = dealOf(l), own = {}, first = -1, singles = A.st().cart.filter(function (x) { return !x.off && x !== l; });
    A.offers(l.items[0]).forEach(function (d, n) {
      if (n === at) { own[n] = l.items.slice(); return; }
      var used = [], hit = 0; d.items.forEach(function (x, i) { if (!i) return; var s = singles.filter(function (y) { return used.indexOf(y) < 0 && A.byId[y.items[0].id].c === A.byId[x.id].c; })[0]; if (s) { used.push(s); hit++; (own[n] = own[n] || {})[i] = s.items[0]; } });
      if (first < 0 && hit === d.items.length - 1) first = n;
    });
    deals.reset(at > -1 ? at : Math.max(first, 0), own);
  }
  function inCart(l, d) { return l.off && l.name === d.name && l.items.every(function (x, i) { return same(x, d.items[i]); }); }
  function take(cart, l) { if (l.qty > 1) l.qty--; else cart.splice(cart.indexOf(l), 1); }
  /* swap: items that are already in the cart become part of the deal, so nobody pays for them twice */
  function get(d) {
    var st = A.st(), l = line(), was = JSON.stringify(st.cart), at = st.cart.indexOf(l), left = d.items.slice();
    if (l.off) { l.items.forEach(function (x) { var i = left.findIndex(function (y) { return same(x, y); }); if (i > -1) left.splice(i, 1); }); take(st.cart, l); }
    left.forEach(function (x) { var s = st.cart.filter(function (y) { return !y.off && same(y.items[0], x); })[0]; if (s) take(st.cart, s); });
    var key = A.key(d.items, d.off), old = st.cart.filter(function (x) { return x.key === key; })[0];
    if (old) old.qty = Math.min(99, old.qty + 1); else st.cart.splice(Math.min(at, st.cart.length), 0, { key: key, items: d.items, qty: 1, off: d.off, name: d.name });
    choose(key); A.save(); var r = $('[data-deal]:checked', cp); if (r) r.focus({ preventScroll: true });
    A.toast('Deal added. You save ' + M(d.full - d.now) + '.', 'Undo', function () { st.cart = JSON.parse(was); pick = null; A.save(); });
  }
  /* everything for this deal is already in the cart, only the discount is missing */
  function ready(d) {
    var n = {}; A.st().cart.forEach(function (l) { if (!l.off) n[A.key(l.items)] = l.qty; });
    return d.items.every(function (x) { var k = A.key([x]); return n[k] > 0 && n[k]--; });
  }
  function setUp() {
    cp.innerHTML = frame(); if (deals) return;
    deals = A.dealBox({
      inside: true, /* the button sits in the chosen deal, so it is always in view */
      get box() { return $('[data-set]', cp); }, item: function () { var l = line(); return l && l.items[0]; }, get: get,
      top: function () { var l = open(); return l.length < 2 ? '' : '<label class="field deal-for"><span>Deals for</span><select data-deal-for>' + l.map(function (x) { return '<option value="' + VS.esc(x.key) + '"' + (x.key === pick ? ' selected' : '') + '>' + VS.esc(A.byId[x.items[0].id].t + (x.items[0].vt ? ', ' + x.items[0].vt : '') + (x.off ? ' (' + x.name + ')' : '')) + '</option>'; }).join('') + '</select></label>'; },
      btn: function (d) {
        var l = line(); if (inCart(l, d)) return { t: 'This deal is in your cart', off: true };
        if (!l.off && ready(d)) return { t: 'Take ' + d.off + '% off', note: 'You already have ' + (d.items.length === 2 ? 'both' : 'all ' + d.items.length) + ' in your cart. Press the button to save ' + M(d.full - d.now) + '.' };
        return { t: l.off ? 'Change to this deal' : 'Get this deal', note: 'What is already in your cart is included in this price.' };
      }
    });
  }
  document.addEventListener('change', function (e) { if (e.target.matches('[data-deal-for]') && cp.contains(e.target)) { choose(e.target.value); deals.draw(); $('[data-deal-for]', cp).focus({ preventScroll: true }); } });
  A.on(function (st) {
    if (!st.cart.length) { cp.innerHTML = empty; return; } if (!$('[data-cart-lines]', cp)) setUp();
    $('[data-cart-lines]', cp).innerHTML = A.lines();
    $('[data-cart-sum]', cp).innerHTML = foot();
    var l = open(); if (A.last !== last) { last = A.last; if (l.some(function (x) { return x.key === last; })) choose(last); }
    if (l.length && !line()) choose((l.filter(function (x) { return !x.off; })[0] || l[0]).key);
    deals.draw();
  });
};
APP.cartView(APP.$('[data-mini-cart]'), function () { return '<div data-cart-lines></div><div class="set-box" data-set></div><div class="cart-foot" data-cart-sum></div>'; }, function () {
  return '<p class="sum-row total"><span>Total</span><span>' + VS.money(APP.total()) + '</span></p><p class="cart-ship">Free shipping</p><div class="cart-go"><a class="btn ghost" href="' + VS.url('cart') + '">View cart</a><a class="btn" href="' + VS.url('checkout') + '">Check out</a></div>';
}, '<p>Your cart is empty.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a> <a class="btn ghost" href="' + VS.url('sale') + '">See the sale</a></p>');

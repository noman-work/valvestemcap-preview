/* Cart, checkout, order received and wishlist pages. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, M = VS.money;
  function sums() { var f = A.st().cart.reduce(function (a, l) { return a + A.full(l) * l.qty; }, 0), t = A.total(); return '<p class="sum-row"><span>Items</span><span>' + M(f) + '</span></p>' + (f > t ? '<p class="sum-row"><span>Discount</span><span>−' + M(f - t) + '</span></p>' : '') + '<p class="sum-row"><span>Shipping</span><span>Free</span></p><p class="sum-row total"><span>Total</span><span>' + M(t) + '</span></p>'; }
  var empty = '<p>Your cart is empty.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a></p>', cp = $('[data-cart-page]'), co = $('[data-checkout]'), rc = $('[data-received]'), wp = $('[data-wish-page]');
  if (cp) (function () {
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
      choose(key); A.save(); var r = $('[name="deal"]:checked', cp); if (r) r.focus({ preventScroll: true });
      A.toast('Deal added. You save ' + M(d.full - d.now) + '.', 'Undo', function () { st.cart = JSON.parse(was); pick = null; A.save(); });
    }
    function setUp() {
      cp.innerHTML = '<div class="cart-grid cart-page"><div data-cart-lines></div><div class="cart-sum" data-cart-sum></div><div class="set-box" data-set></div></div>';
      if (deals) return;
      deals = A.dealBox({
        get box() { return $('[data-set]', cp); }, item: function () { var l = line(); return l && l.items[0]; }, get: get,
        top: function () { var l = open(); return l.length < 2 ? '' : '<label class="field deal-for"><span>Deals for</span><select data-deal-for>' + l.map(function (x) { return '<option value="' + VS.esc(x.key) + '"' + (x.key === pick ? ' selected' : '') + '>' + VS.esc(A.byId[x.items[0].id].t + (x.items[0].vt ? ', ' + x.items[0].vt : '') + (x.off ? ' (' + x.name + ')' : '')) + '</option>'; }).join('') + '</select></label>'; },
        btn: function (d) { var l = line(); return inCart(l, d) ? { t: 'This deal is in your cart', off: true } : { t: l.off ? 'Change to this deal' : 'Get this deal', note: 'Items already in your cart count toward the deal. You do not pay for them twice.' }; }
      });
    }
    document.addEventListener('change', function (e) { if (e.target.matches('[data-deal-for]')) { choose(e.target.value); deals.draw(); $('[data-deal-for]').focus({ preventScroll: true }); } });
    A.on(function (st) {
      if (!st.cart.length) { cp.innerHTML = empty; return; } if (!$('[data-cart-lines]', cp)) setUp();
      $('[data-cart-lines]', cp).innerHTML = A.lines();
      $('[data-cart-sum]', cp).innerHTML = sums() + '<a class="btn big" href="' + VS.url('checkout') + '">Check out</a><p class="note">You can order without an account. Pay by card or PayPal.</p>';
      var l = open(); if (l.length && !line()) choose((l.filter(function (x) { return !x.off; })[0] || l[0]).key);
      deals.draw();
    });
  })();
  if (co) {
    A.on(function (st) { if (!st.cart.length) co.innerHTML = '<div>' + empty + '</div>'; else $('[data-co-sum]').innerHTML = '<h2 class="vh">Order summary</h2>' + A.lines(true) + '<br>' + sums(); });
    $('form', co).addEventListener('submit', function (e) { e.preventDefault(); var f = e.target, m = A.check(f); $('[data-err]', f).textContent = m; if (m) return; var st = A.st(); st.order = { cart: st.cart, total: A.total(), city: f.elements.city.value, country: f.elements.country.value, pay: f.elements.pay.value, zip: f.elements.zip.value, first: f.elements.first.value, last: f.elements.last.value, street: f.elements.street.value, no: '1', date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }; st.cart = []; A.save(); location.href = VS.url('checkout/order-received'); });
  }
  if (rc) A.on(function (st) { var o = st.order; rc.innerHTML = o ? '<div class="done"><h1>Your order is in</h1><p>This is a preview, so nothing was charged and nothing will ship. On the finished site, a confirmation email with the order number goes out now.</p><ul class="cart-lines">' + o.cart.map(function (l) { return A.line(l, true); }).join('') + '</ul><p class="sum-row total"><span>Total</span><span>' + M(o.total) + '</span></p><p>Paid by ' + (o.pay === 'Card' ? 'card' : 'PayPal') + '. Going to ' + VS.esc(o.city) + ', ' + VS.esc(o.country) + '.</p><p><a class="btn" href="' + VS.url('shop') + '">Keep shopping</a> <a class="btn ghost" href="' + VS.url('order-tracking') + '">Track an order</a></p></div>' : '<h1>No order yet</h1>' + '<p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a></p>'; });
  if (wp) A.on(function (st) { wp.innerHTML = st.wish.length ? '<ul>' + st.wish.map(function (id) { var p = A.byId[id]; return '<li class="wish-row"><div class="line-pic k-' + p.k + '"><img src="' + VS.img(p.i) + '" alt="" width="110" height="110"></div><p><a href="' + VS.url('product/' + p.s) + '">' + VS.esc(p.t) + '</a><br><span class="price">' + VS.priceHtml(p) + '</span></p>' + (p.v ? '<a class="btn small ghost" href="' + VS.url('product/' + p.s) + '">Choose options</a>' : '<button type="button" class="btn small ghost" data-add="' + id + '">Add to cart</button>') + '<button type="button" class="link-btn" data-wish="' + id + '" aria-label="Remove ' + VS.esc(p.t) + '">Remove</button></li>'; }).join('') + '</ul>' : '<p>Nothing saved yet. Press the heart on a product to keep it here.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a></p>'; });
})();

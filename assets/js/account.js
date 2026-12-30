/* My account: sign-in, and the signed-in pages with the side menu. In the preview any email signs in; the password is not kept. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-account]'); if (!box) return; var page = box.dataset.account, M = VS.money, E = VS.esc;
  function order(o) { return '<div class="ord"><div class="ord-head"><p><strong>Order ' + E(o.no || '1') + '</strong><br>' + E(o.date || '') + '</p><p>Received<br><strong>' + M(o.total) + '</strong></p></div><ul class="cart-lines">' + o.cart.map(function (l) { return A.line(l, true); }).join('') + '</ul></div>'; }
  function addr(o) { return o ? '<address>' + E(o.first + ' ' + o.last) + '<br>' + E(o.street) + '<br>' + E(o.city) + ' ' + E(o.zip) + '<br>' + E(o.country) + '</address>' : ''; }
  var V = {
    home: function (st) {
      var mk = st.make || 'porsche', l = PRODUCTS.filter(function (p) { return p.m.indexOf(mk) > -1; }).sort(function (a, b) { return (a.pop || 99) - (b.pop || 99) || b.id - a.id; }).slice(0, 4);
      return '<h1>My account</h1><div class="acc-tiles"><section><h2>Your brand</h2><p class="acc-big">' + E(st.make ? A.makeBy[st.make].n : 'Not chosen yet') + '</p><button type="button" class="btn small ghost" data-open="makes">' + (st.make ? 'Change brand' : 'Choose your brand') + '</button></section><section><h2>Last order</h2><p class="acc-big">' + (st.order ? M(st.order.total) : 'No orders yet') + '</p><a class="btn small ghost" href="' + VS.url(st.order ? 'my-account-2/orders' : 'shop') + '">' + (st.order ? 'See the order' : 'Start shopping') + '</a></section><section><h2>Wishlist</h2><p class="acc-big">' + st.wish.length + (st.wish.length === 1 ? ' item' : ' items') + '</p><a class="btn small ghost" href="' + VS.url('wishlist') + '">Open wishlist</a></section></div><h2 class="acc-h">' + (st.make ? 'Picked for your ' : 'Popular for ') + E(A.makeBy[mk].n) + '</h2><ul class="cards acc-cards">' + l.map(function (p) { return VS.card(p); }).join('') + '</ul>';
    },
    orders: function (st) { return '<h1>Orders</h1>' + (st.order ? order(st.order) + '<p>Questions about this order? <a href="' + VS.url('contact-us') + '">Contact us</a></p>' : '<p>You have no orders yet. When you order, you can follow it here.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a></p>'); },
    'edit-address': function (st) { var o = st.order; return '<h1>Address</h1>' + (o && o.street ? '<p>We use this address at checkout.</p>' + addr(o) : '<p>No address saved. We save it when you place your first order.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a></p>'); },
    'edit-account': function (st) { return '<h1>Account details</h1><form class="acc-form" data-acc-save><label class="field"><span>Email</span><input name="email" type="email" required autocomplete="email" value="' + E(st.user.email) + '"></label><button class="btn">Save changes</button><p class="form-msg" role="status"></p></form>'; }
  };
  function paint(st) {
    $('[data-guest]').hidden = !!st.user; $('[data-member]').hidden = !st.user; if (!st.user) return;
    $('[data-user]').textContent = st.user.email; $('[data-acc-main]').innerHTML = V[page](st);
  }
  var was; A.on(function (st) { var k = JSON.stringify([st.user, st.make, st.order && st.order.total, st.wish.length]); if (k !== was) { was = k; paint(st); $$('[data-wish]').forEach(function (e) { e.setAttribute('aria-pressed', st.wish.indexOf(+e.dataset.wish) > -1); }); } });
  $$('[data-signin]').forEach(function (f) { f.noValidate = true; f.addEventListener('submit', function (e) { e.preventDefault(); var m = A.check(f); $('.form-msg', f).textContent = m; if (m) return; A.st().user = { email: f.elements.email.value }; f.reset(); A.save(); window.scrollTo(0, 0); }); });
  box.addEventListener('click', function (e) { if (e.target.closest('[data-signout]')) { A.st().user = null; A.save(); A.toast('You are signed out.'); } });
  box.addEventListener('submit', function (e) { var f = e.target.closest('[data-acc-save]'); if (!f) return; e.preventDefault(); f.noValidate = true; var m = A.check(f); if (!m) { A.st().user.email = f.elements.email.value; A.save(); } $('[data-acc-save] .form-msg').textContent = m || 'Saved.'; });
  var on = $('.acc-nav [aria-current]'); if (on && on.scrollIntoView && innerWidth < 861) on.parentElement.parentElement.scrollLeft = on.offsetLeft - 16;
})();

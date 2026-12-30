/* Site-wide: saved cart, wishlist and make; header search; side sheets; card buttons. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  VS.setRoot(document.documentElement.dataset.root, document.documentElement.dataset.v);
  VS.index(PRODUCTS);
  var byId = {}; PRODUCTS.forEach(function (p) { byId[p.id] = p; });
  var makeBy = {}; MAKES.forEach(function (m) { makeBy[m.s] = m; });

  /* Saved state. localStorage first; window.name keeps it between pages if a browser blocks storage for files opened from disk. */
  var KEY = 'vsc-preview', st = { t: 0, cart: [], wish: [], make: null, order: null };
  function read(raw) { try { var d = JSON.parse(raw); return d && Array.isArray(d.cart) ? d : null; } catch (e) { return null; } }
  function load() { var a = null, b = null; try { a = read(localStorage.getItem(KEY)); } catch (e) {} if (window.name.indexOf(KEY) === 0) b = read(window.name.slice(KEY.length)); var d = a && b ? (a.t >= b.t ? a : b) : a || b; if (d) st = d; if (!makeBy[st.make]) st.make = null; st.cart = st.cart.filter(function (l) { return l.items && l.items.every(function (i) { return byId[i.id]; }); }); st.wish = (st.wish || []).filter(function (i) { return byId[i]; }); }
  function save() { st.t = Date.now(); var s = JSON.stringify(st); try { localStorage.setItem(KEY, s); } catch (e) {} window.name = KEY + s; paint(); }
  function on(f) { subs.push(f); } var subs = [];
  function paint() { subs.forEach(function (f) { f(st); }); }

  /* lines: {key, items:[{id,vt,p,img,k}], off, name, qty} */
  function unit(l) { var s = l.items.reduce(function (a, i) { return a + i.p; }, 0); return Math.round(s * (100 - (l.off || 0)) / 100); }
  function full(l) { return l.items.reduce(function (a, i) { return a + i.p; }, 0); }
  function total() { return st.cart.reduce(function (a, l) { return a + unit(l) * l.qty; }, 0); }
  function count() { return st.cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function item(p, v) { return v ? { id: p.id, vt: v[0].map(function (x, i) { return p.c === 'frames' ? x.replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames') : p.a[i].n + ': ' + x.replace('1 pc', '1 piece').replace('2 pcs', '2 pieces'); }).join(', '), p: v[1], img: v[3], k: v[4] } : { id: p.id, vt: '', p: p.p, img: p.i, k: p.k }; }
  function keyOf(items, off) { return items.map(function (i) { return i.id + '/' + i.vt; }).join('|') + (off || ''); }
  function add(items, qty, off, name) {
    var key = keyOf(items, off), l = st.cart.filter(function (x) { return x.key === key; })[0];
    if (l) l.qty = Math.min(99, l.qty + qty); else st.cart.push({ key: key, items: items, qty: Math.min(99, qty), off: off || 0, name: name || '' });
    save(); openSheet('cart');
  }
  function setQty(key, q) { st.cart.forEach(function (l) { if (l.key === key) l.qty = Math.max(1, Math.min(99, q || 1)); }); save(); }
  function removeLine(key) { var i = st.cart.findIndex(function (l) { return l.key === key; }), l = st.cart[i]; if (!l) return; st.cart.splice(i, 1); save(); toast('Removed from your cart.', 'Undo', function () { st.cart.splice(i, 0, l); save(); }); }
  function linesHtml(small) {
    return '<ul class="cart-lines">' + st.cart.map(function (l) { return lineHtml(l, small); }).join('') + '</ul>';
  }
  function lineHtml(l, small) {
    var it = l.items[0], e = VS.esc, twins = l.items.length === 2 && l.items[0].id === l.items[1].id && l.items[0].vt === l.items[1].vt;
    function pic(i) { return '<div class="line-pic k-' + i.k + '"><img src="' + VS.img(i.img) + '" alt="" width="84" height="84"></div>'; }
    return '<li class="line" data-key="' + e(l.key) + '">' + (l.items.length > 1 ? '<div class="line-pics n' + l.items.length + '">' + l.items.map(pic).join('') + '</div>' : pic(it)) + '<div>' +
      (l.name ? '<p><strong>' + e(l.name) + '</strong>, ' + l.off + '% off</p>' : '') +
      (twins ? [it] : l.items).map(function (i) { var q = byId[i.id]; return '<p>' + (twins ? '2 × ' : '') + '<a href="' + VS.url('product/' + q.s) + '">' + e(q.t) + '</a>' + (i.vt ? '<br><span class="v">' + e(i.vt) + '</span>' : '') + '</p>'; }).join('') +
      '</div><p class="amt">' + (l.off ? '<s>' + VS.money(full(l) * l.qty) + '</s><br>' : '') + VS.money(unit(l) * l.qty) + (small ? '<br><span class="v">Qty ' + l.qty + '</span>' : '') + '</p>' +
      (small ? '' : '<div class="line-ctl"><div class="qty"><button type="button" data-lq="-1" aria-label="One less"' + (l.qty < 2 ? ' disabled' : '') + '>−</button><input value="' + l.qty + '" type="number" min="1" max="99" data-lqi aria-label="Quantity"><button type="button" data-lq="1" aria-label="One more">+</button></div><button type="button" class="link-btn" data-lx>Remove</button></div>') + '</li>';
  }
  document.addEventListener('click', function (ev) {
    var li = ev.target.closest('[data-key]'); if (!li) return; var k = li.dataset.key, l = st.cart.filter(function (x) { return x.key === k; })[0]; if (!l) return;
    var q = ev.target.closest('[data-lq]'); if (q) { var box = li.closest('dialog') ? 'dialog[open]' : '[data-cart-page]', d = q.dataset.lq; setQty(k, l.qty + +d); $$(box + ' [data-key]').forEach(function (x) { if (x.dataset.key === k) { var b = $('[data-lq="' + d + '"]', x); (b.disabled ? $('[data-lq="1"]', x) : b).focus(); } }); }
    if (ev.target.closest('[data-lx]')) removeLine(k);
  });
  document.addEventListener('change', function (ev) { if (ev.target.matches('[data-lqi]')) setQty(ev.target.closest('[data-key]').dataset.key, parseInt(ev.target.value, 10)); });

  /* one-tap offer: turn a single item into a set. Discounts are the shop's own bundle rules. */
  function offer(it) { var p = byId[it.id], r = VS.partner(PRODUCTS, p); if (!r) return null; var b = r.same ? it : item(r.p, r.p.v ? r.p.v[0] : null), f = it.p + b.p, t = Math.round(f * (100 - r.off) / 100); return { items: [it, b], p: r.p, off: r.off, same: r.same, full: f, now: t, name: r.same ? '2 ' + ({ caps: 'sets of valve caps', keys: 'keychains', clips: 'sunglasses holders', ashtrays: 'ashtrays', fresh: 'air fresheners' })[p.c] : VS.CATS[p.c].one + ' + ' + VS.CATS[r.p.c].one.toLowerCase() }; }
  /* all deals for a product page */
  var TWO = { caps: '2 sets of valve caps', keys: '2 keychains', clips: '2 sunglasses holders', ashtrays: '2 ashtrays', fresh: '2 air fresheners' };
  /* own: items the shopper picked, own[deal number][place in the deal] */
  function offers(it, own) {
    var p = byId[it.id];
    return VS.deals(PRODUCTS, p).map(function (d, n) {
      var l = [it].concat(d.same ? [it] : d.ps.map(function (q) { return item(q, q.v ? q.v[0] : null); })).map(function (x, i) { return own && own[n] && own[n][i] || x; }), f = l.reduce(function (a, i) { return a + i.p; }, 0);
      return { items: l, off: d.off, full: f, now: Math.round(f * (100 - d.off) / 100), name: d.same ? TWO[p.c] : [p].concat(d.ps).map(function (q, i) { var o = VS.CATS[q.c].one; return i ? o.toLowerCase() : o; }).join(' + ') };
    });
  }
  function upsell() {
    if (st.cart.some(function (l) { return l.off; })) return ''; var l = st.cart.filter(function (x) { return offer(x.items[0]); })[0]; if (!l) return ''; var o = offer(l.items[0]);
    return '<div class="upsell"><div class="line-pic k-' + o.items[1].k + '"><img src="' + VS.img(o.items[1].img) + '" alt="" width="72" height="72"></div><p><strong>' + (o.same ? 'Add a second one' : 'Add the matching ' + VS.CATS[o.p.c].one.toLowerCase()) + '</strong><br>Both for ' + VS.money(o.now) + ' <s>' + VS.money(o.full) + '</s></p><button type="button" class="btn small dark" data-upsell="' + VS.esc(l.key) + '">Add, ' + o.off + '% off both</button></div>';
  }
  document.addEventListener('click', function (ev) { var b = ev.target.closest('[data-upsell]'); if (!b) return; var i = st.cart.findIndex(function (x) { return x.key === b.dataset.upsell; }), l = st.cart[i]; if (!l) return; var o = offer(l.items[0]); if (l.qty > 1) l.qty--; else st.cart.splice(i, 1); add(o.items, 1, o.off, o.name); });

  /* toast with optional undo */
  var tt; function toast(msg, label, fn) {
    var t = $('[data-toast]'), host = $('dialog[open]:not(.closing)') || document.body; host.appendChild(t); t.textContent = ''; var s = document.createElement('span'); s.textContent = msg; t.appendChild(s);
    if (label) { var b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = function () { t.textContent = ''; fn(); }; t.appendChild(b); }
    clearTimeout(tt); tt = setTimeout(function () { t.textContent = ''; }, 6000);
  }

  /* sheets */
  /* Panels slide out before they close. A finished timer, not only the animation event, makes sure they always close. */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  function closeSheet(d, then) {
    if (!d || !d.open || d.classList.contains('closing')) return;
    function end() { clearTimeout(t); d.classList.remove('closing'); d.style.transform = ''; d.close(); if (then) then(); }
    if (calm.matches) { d.close(); if (then) then(); return; }
    d.classList.add('closing'); var t = setTimeout(end, 270);
  }
  document.querySelectorAll('dialog.sheet').forEach(function (d) {
    d.addEventListener('cancel', function (e) { e.preventDefault(); closeSheet(d); });
    /* swipe the panel back to the side it came from */
    var x0, y0, dx = 0, on = false, dir = d.classList.contains('left') ? -1 : 1;
    d.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; on = false; }, { passive: true });
    d.addEventListener('touchmove', function (e) { var x = e.touches[0].clientX - x0, y = e.touches[0].clientY - y0; if (!on && Math.abs(x) > 12 && Math.abs(x) > Math.abs(y) * 1.6) { on = true; d.classList.add('drag'); } if (on) { dx = x * dir > 0 ? x : 0; d.style.transform = 'translateX(' + dx + 'px)'; } }, { passive: true });
    function up() { if (!on) return; on = false; d.classList.remove('drag'); if (Math.abs(dx) > 80) closeSheet(d); else d.style.transform = ''; }
    d.addEventListener('touchend', up); d.addEventListener('touchcancel', up);
  });
  /* menu photos are ready before the first tap */
  window.addEventListener('load', function () { $$('#menu img').forEach(function (i) { i.loading = 'eager'; }); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) $$('dialog[open]').forEach(function (d) { d.classList.remove('closing'); d.style.transform = ''; d.close(); }); });
  function openSheet(id) { var d = document.getElementById(id); if (id === 'makes') makeList(''); if (d.classList.contains('closing')) return setTimeout(function () { openSheet(id); }, 280); if (!d.open) { $$('dialog[open]').forEach(function (x) { closeSheet(x); }); d.showModal(); } }
  document.addEventListener('click', function (ev) {
    var o = ev.target.closest('[data-open]'); if (o) openSheet(o.dataset.open);
    var c = ev.target.closest('[data-close]'); if (c) closeSheet(c.closest('dialog'));
    if (ev.target.matches && ev.target.matches('dialog.sheet')) { var r = ev.target.getBoundingClientRect(); if (ev.clientX && (ev.clientX < r.left || ev.clientX > r.right)) closeSheet(ev.target); }
  });

  /* make */
  function setMake(m) { st.make = m || null; save(); }
  function makeList(q) {
    q = q.trim().toLowerCase(); var gs = [['Cars', 'car'], ['Motorcycles and scooters', 'bike'], ['Wheels, tires and tuners', 'wheel']];
    function li(m) { return '<li><button type="button" data-set-make="' + m.s + '"' + (st.make === m.s ? ' aria-current="true"' : '') + '><span>' + VS.esc(m.n) + '</span><span>' + m.k + '</span></button></li>'; }
    var top = q ? '' : '<h3>Most parts</h3><ul>' + MAKES.slice().sort(function (a, b) { return b.k - a.k; }).slice(0, 8).map(li).join('') + '</ul>';
    var h = top + gs.map(function (g) { var l = MAKES.filter(function (m) { return m.g === g[1] && m.n.toLowerCase().indexOf(q) > -1; }); return l.length ? '<h3>' + g[0] + '</h3><ul>' + l.map(li).join('') + '</ul>' : ''; }).join('');
    $('[data-make-list]').innerHTML = h || '<p>No brand with that name. Check the spelling, or <a href="' + VS.url('contact-us') + '">ask us</a>.</p>'; $('[data-make-clear]').hidden = !st.make;
  }
  $('[data-make-filter]').addEventListener('input', function () { makeList(this.value); });
  $('[data-make-clear]').addEventListener('click', function () { setMake(null); closeSheet($('#makes')); toast('Showing all brands.'); });
  document.addEventListener('click', function (ev) { var b = ev.target.closest('[data-set-make]'); if (!b) return; var m = b.dataset.setMake; $('[data-make-filter]').value = ''; setMake(m);
    /* lists filter in place; every other page goes to the brand page */
    if (document.dispatchEvent(new CustomEvent('brandpick', { detail: m, cancelable: true }))) location.href = VS.url('product-tag/' + m, /product-tag/.test(location.pathname) && /[?&]type=[a-z]+/.test(location.search) ? '?type=' + new URLSearchParams(location.search).get('type') : ''); else closeSheet($('#makes')); });

  /* a color or amount chosen on a card: load the photo first, then swap the card */
  function pickOn(b) {
    var c = b.closest('.card'), kv = b.dataset.pick.split(':'), box = document.createElement('ul'), done = false, im = new Image();
    box.innerHTML = VS.card(byId[kv[0]], { vi: kv[1] == null ? null : +kv[1], now: 1 }); var n = box.firstChild, ni = $('.tile img', n);
    $$('[data-pick]', c).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    $('[data-wish]', n).setAttribute('aria-pressed', st.wish.indexOf(+kv[0]) > -1);
    function swap() { if (done || !c.isConnected || b.getAttribute('aria-pressed') !== 'true') return; done = true; var f = c.contains(document.activeElement) && document.activeElement.dataset.pick; c.replaceWith(n); if (f) { var t = $('[data-pick="' + f + '"]', n); if (t) t.focus({ preventScroll: true }); } }
    im.onload = im.onerror = swap; im.sizes = ni.sizes; im.srcset = ni.srcset; im.src = ni.src; setTimeout(swap, 900);
  }

  /* card buttons */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-add]'); if (a) { var ap = byId[a.dataset.add]; add([item(ap, a.dataset.vi ? ap.v[+a.dataset.vi] : null)], 1); }
    var w = ev.target.closest('[data-wish]'); if (w) { var id = +w.dataset.wish, i = st.wish.indexOf(id); if (i < 0) st.wish.push(id); else st.wish.splice(i, 1); save(); toast(i < 0 ? 'Saved to your wishlist.' : 'Removed from your wishlist.'); }
    var pk = ev.target.closest('[data-pick]'); if (pk && pk.getAttribute('aria-pressed') !== 'true') pickOn(pk);
  });

  /* search */
  function search(q, list) {
    var w = q.toLowerCase().replace(/[^\p{L}\p{N}.\-+ ]/gu, ' ').split(/\s+/).filter(Boolean).map(function (x) { return x.replace(/(.{3,})s$/, '$1'); }); if (!w.length) return list || PRODUCTS;
    var alias = { mercede: 'mercedes', mercedes: 'mercedes', benz: 'mercedes', vw: 'volkswagen', chevy: 'chevrolet', harley: 'harley', aluminium: 'aluminum', tyre: 'tire', keyring: 'keychain', beemer: 'bmw' };
    return (list || PRODUCTS).filter(function (p) {
      if (!p._q) p._q = (p.t + ' ' + VS.CATS[p.c].n + ' ' + VS.CATS[p.c].one + ' ' + VS.FIN[p.f] + ' ' + p.m.map(function (m) { return makeBy[m].n; }).join(' ') + ' ' + p.col.join(' ') + ' ' + p.sku + (p.c === 'caps' ? ' tire valve stem cap' : '') + (p.c === 'hangers' ? ' hook' : '') + (p.c === 'fresh' ? ' magnetic' : '')).toLowerCase();
      return w.every(function (x) { return p._q.indexOf(alias[x] || x) > -1; });
    });
  }
  var inp = $('#q'), sg = $('#sugg');
  inp.addEventListener('input', function () {
    var q = inp.value.trim(); if (q.length < 2) { sg.hidden = true; return; }
    var r = VS.uniq(search(q)), mk = MAKES.filter(function (m) { return m.n.toLowerCase().indexOf(q.toLowerCase()) === 0; }).slice(0, 2);
    r.sort(function (a, b) { return (b.m[0] === st.make) - (a.m[0] === st.make); });
    sg.innerHTML = (mk.map(function (m) { return '<a class="all" href="' + VS.url('product-tag/' + m.s) + '">All ' + VS.esc(m.n) + ' parts (' + m.k + ')</a>'; }).join('')) + (r.length ? r.slice(0, 6).map(function (p) { return '<a href="' + VS.url('product/' + p.s) + '"><img src="' + VS.img(p.i) + '" alt="" width="48" height="48"><span>' + VS.esc(p.t) + '</span><span>' + VS.money(p.p) + '</span></a>'; }).join('') + (r.length > 6 ? '<a class="all" href="' + VS.url('shop', '?s=' + encodeURIComponent(q)) + '">See all ' + r.length + ' results</a>' : '') : '<p>Nothing found for “' + VS.esc(q) + '”. Try a brand, such as Honda.</p>');
    sg.hidden = false;
  });
  document.addEventListener('click', function (ev) { if (!ev.target.closest('[data-search]')) sg.hidden = true; });
  $('[data-search]').addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { sg.hidden = true; inp.focus(); }
    if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && !sg.hidden) { var l = $$('a', sg), i = l.indexOf(document.activeElement) + (ev.key === 'ArrowDown' ? 1 : -1); ev.preventDefault(); if (i < 0) inp.focus(); else if (l[i]) l[i].focus(); }
  });
  $('[data-search]').addEventListener('submit', function (ev) { ev.preventDefault(); if (inp.value.trim()) location.href = VS.url('shop', '?s=' + encodeURIComponent(inp.value.trim())); else inp.focus(); });

  /* forms that need a server */
  function check(form) {
    var bad = $$('input,textarea,select', form).filter(function (i) { var ok = i.checkValidity(); i.setAttribute('aria-invalid', !ok); return !ok; });
    if (!bad.length) return ''; bad[0].focus(); var n = $('span', bad[0].closest('label')).textContent.toLowerCase();
    return bad[0].validity.valueMissing ? 'Fill in: ' + n + '.' : 'Check this: ' + n + '.';
  }
  $$('[data-demo]').forEach(function (f) { f.noValidate = true; f.addEventListener('submit', function (ev) { ev.preventDefault(); $('.form-msg', f).textContent = check(f) || f.dataset.demo; }); });

  on(function () {
    $$('[data-cart-count]').forEach(function (e) { e.textContent = count(); e.hidden = !count(); });
    $$('[data-wish-count]').forEach(function (e) { e.textContent = st.wish.length; e.hidden = !st.wish.length; });
    $$('[data-wish]').forEach(function (e) { e.setAttribute('aria-pressed', st.wish.indexOf(+e.dataset.wish) > -1); });
    $$('[data-make-name]').forEach(function (e) { e.textContent = st.make ? makeBy[st.make].n : 'Brands'; });
    $$('.make-btn').forEach(function (e) { e.toggleAttribute('data-on', !!st.make); });
    $$('[data-acc-label]').forEach(function (e) { e.textContent = st.user ? 'My account' : 'Sign in'; });
    $('[data-mini-cart]').innerHTML = st.cart.length ? linesHtml() + upsell() + '<div class="cart-foot"><p class="sum-row"><span>Shipping</span><span>Free</span></p><p class="sum-row total"><span>Total</span><span>' + VS.money(total()) + '</span></p><a class="btn" href="' + VS.url('checkout') + '">Check out</a><a class="btn ghost" href="' + VS.url('cart') + '">View cart</a></div>' : '<p>Your cart is empty.</p><p><a class="btn" href="' + VS.url('shop') + '">Shop all parts</a> <a class="btn ghost" href="' + VS.url('sale') + '">See the sale</a></p>';
  });
  window.APP = { open: openSheet, close: closeSheet, offer: offer, offers: offers, upsell: upsell, $: $, $$: $$, st: function () { return st; }, on: on, save: save, add: add, key: keyOf, item: item, unit: unit, full: full, total: total, count: count, lines: linesHtml, line: lineHtml, byId: byId, makeBy: makeBy, setMake: setMake, search: search, toast: toast, check: check };
  load(); document.addEventListener('DOMContentLoaded', paint);
  window.addEventListener('pageshow', function (e) { if (e.persisted) { load(); paint(); } });
})();

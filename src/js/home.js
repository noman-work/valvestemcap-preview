/* Home: the cap dial swaps the whole range to one make; place photos; build-a-set. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, NAMES = ['bmw', 'chevrolet', 'porsche', 'honda', 'toyota', 'volkswagen', 'cadillac', 'lexus', 'land-rover', 'audi', 'mercedes-benz', 'jaguar'];
  var dial = $('[data-dial]'), turn = $('.dial-turn', dial), ang = 0, cur = 0, shown = 'bmw';
  function range(make) {
    if (make === shown) return; shown = make; var m = A.makeBy[make], bench = $('.bench'); bench.classList.add('swap');
    setTimeout(function () {
      VS.RANGE.forEach(function (c) {
        var el = $('[data-slot="' + c + '"]'), p = VS.pick(PRODUCTS, make, c), n;
        n = document.createElement(p ? 'a' : 'div'); n.dataset.slot = c; n.className = 'slot s-' + c + (p ? '' : ' slot-none');
        if (p) { n.href = VS.url('product/' + p.s); n.innerHTML = '<span class="slot-pic k-' + p.k + '"><img src="' + VS.img(p.i, c === 'frames') + '" alt="" width="360" height="360"></span><span class="slot-txt"><span class="slot-n">' + VS.CATS[c].one + '</span> <span class="slot-p">' + VS.money(p.p) + '</span></span>'; }
        else n.innerHTML = '<span><strong>' + VS.CATS[c].one + '</strong><br>None for ' + VS.esc(m.n) + ' <a href="' + VS.url('product-category/' + VS.CATS[c].s) + '">See other makes</a></span>';
        el.replaceWith(n);
      });
      bench.classList.remove('swap');
    }, 160);
    $('[data-dial-name]').textContent = m.n; $('[data-dial-count]').textContent = m.k + (m.k === 1 ? ' product' : ' products');
    var s = $('[data-dial-shop]'); s.href = VS.url('product-tag/' + make); s.textContent = 'Shop all ' + m.n + ' parts'; $('[data-make-select]').value = make; dial.setAttribute('aria-valuetext', m.n);
  }
  function mark() { $$('.dial-name', dial).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === cur); }); }
  function go(i, keep) { var n = ((i % 12) + 12) % 12, d = (-n * 30) - ang; d = ((d % 360) + 540) % 360 - 180; ang += d; cur = n; turn.style.setProperty('--a', ang + 'deg'); dial.setAttribute('aria-valuenow', n + 1); mark(); range(NAMES[n]); if (!keep) A.setMake(NAMES[n]); }
  $$('[data-dial-step]').forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.dataset.dialStep); }); b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); });
  dial.addEventListener('keydown', function (e) { if (e.target !== dial) return; var k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (k) { e.preventDefault(); go(cur + k); } if (e.key === 'Home') { e.preventDefault(); go(0); } if (e.key === 'End') { e.preventDefault(); go(11); } });
  var drag = null;
  function at(e) { var r = dial.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; }
  dial.addEventListener('pointerdown', function (e) { drag = { last: at(e), sum: 0, a: ang, hit: e.target.closest('.dial-name') }; dial.setPointerCapture(e.pointerId); });
  dial.addEventListener('pointermove', function (e) { if (!drag) return; var n = at(e), d = ((n - drag.last + 540) % 360) - 180; drag.last = n; drag.sum += d; if (Math.abs(drag.sum) > 4) { dial.classList.add('drag'); ang = drag.a + drag.sum; turn.style.setProperty('--a', ang + 'deg'); var i = ((Math.round(-ang / 30) % 12) + 12) % 12; if (i !== cur) { cur = i; mark(); range(NAMES[i]); } } });
  function end() { if (!drag) return; var g = drag; drag = null; dial.classList.remove('drag'); if (Math.abs(g.sum) > 4) go(Math.round(-ang / 30)); else if (g.hit) go(+g.hit.dataset.i); }
  dial.addEventListener('pointerup', end); dial.addEventListener('pointercancel', end);
  function show(m, keep) { var i = NAMES.indexOf(m); if (i > -1) go(i, keep); else { cur = -1; mark(); range(m); cur = 0; if (!keep) A.setMake(m); } }
  $('[data-make-select]').addEventListener('change', function () { if (this.value) show(this.value); });
  A.on(function (st) { if (st.make && st.make !== shown) show(st.make, true); });
  mark();

  /* place list drives the photo */
  var lis = $$('[data-places] li'), pics = $$('.places-pic img');
  lis.forEach(function (li) { ['mouseenter', 'focusin'].forEach(function (ev) { li.addEventListener(ev, function () { lis.forEach(function (x, i) { x.classList.toggle('on', x === li); pics[i].classList.toggle('on', x === li); }); }); }); });

  /* build a set: same rules as the live bundle builder */
  var SETS = { 'frames,caps': ['bundle-license-plate-frame-valve-caps', 15], 'frames,bolts': ['bundle-license-plate-frame-bolts', 15], 'frames,keys': ['bundle-license-plate-frame-keychain', 15], 'frames,caps,keys': ['bundle-frame-valve-caps-keychain', 15], 'frames,caps,bolts': ['bundle-frame-valve-caps-bolts', 15], 'frames,keys,bolts': ['bundle-frame-keychain-bolts', 15], 'caps,keys': ['bundle-valve-cap-keychain', 10] };
  function mix() {
    var out = $('[data-mix-out]'), k = $$('.mix-opts input:checked').map(function (i) { return i.value; }), s = SETS[k.join()], mk = A.st().make || 'bmw';
    if (!k.length) { out.innerHTML = '<p>Tick a plate frame, valve caps, keychain or plate bolts to start.</p>'; return; }
    var ps = k.map(function (c) { return VS.pick(PRODUCTS, mk, c) || VS.pick(PRODUCTS, 'bmw', c); }), sum = ps.reduce(function (a, p) { return a + p.p; }, 0);
    var tip = k.length === 1 ? 'Add 1 more part to get a set price.' : k.length === 4 ? 'Sets have 2 or 3 parts. Untick 1 part.' : 'This mix has no set price. Add the plate frame.';
    out.innerHTML = '<ul class="mix-items">' + ps.map(function (p) { return '<li><a href="' + VS.url('product/' + p.s) + '"><img class="k-' + p.k + '" src="' + VS.img(p.i) + '" alt="" width="360" height="360">' + VS.esc(p.t) + '</a><br>' + VS.money(p.p) + '</li>'; }).join('') + '</ul>' +
      (s ? '<p class="mix-sum"><span><strong>' + VS.money(Math.round(sum * (100 - s[1]) / 100)) + '</strong> <s>' + VS.money(sum) + '</s> ' + s[1] + '% off</span><a class="btn" href="' + VS.url(s[0]) + '">Choose items for this set</a></p>' : '<p class="mix-sum"><span><strong>' + VS.money(sum) + '</strong> full price</span><span>' + tip + '</span></p>');
  }
  $$('.mix-opts input').forEach(function (i) { i.addEventListener('change', mix); }); A.on(mix);
})();

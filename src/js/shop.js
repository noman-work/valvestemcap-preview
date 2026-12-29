/* Shop, category and make pages: filters, sort, search results, load more. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-list]'); if (!box) return;
  var scope = JSON.parse(box.dataset.list), qs = new URLSearchParams(location.search), PAGE = 24, shown = PAGE;
  var F = { type: [], make: [], finish: [], color: [], price: [], sale: [] }, sort = '', q = scope.q || qs.get('s') || '';
  Object.keys(F).forEach(function (k) { if (qs.get(k)) F[k] = qs.get(k).split(','); }); if (qs.get('sort')) sort = qs.get('sort');
  var base = A.search(q).filter(function (p) {
    if (scope.c ? p.c !== scope.c : p.c === 'bundles' && !scope.m) return false;
    if (scope.m && p.m.indexOf(scope.m) < 0) return false;
    if (scope.nw && !p.nw || scope.o && !p.o || scope.sale && !(p.sale && p.r > p.p)) return false;
    if (scope.cars && !p.m.some(function (m) { return A.makeBy[m].g === 'car'; })) return false;
    return true;
  });
  if (qs.get('s')) { $('h1').textContent = 'Results for “' + q + '”'; $('#q').value = q; document.title = 'Results for ' + q + ' | Valve Stem Cap'; }
  var PR = { a: ['Under $25', 0, 2499], b: ['$25 to $29.99', 2500, 2999], c: ['$30 to $39.99', 3000, 3999], d: ['$40 and over', 4000, 1e9] };
  var get = { type: function (p) { return [p.c]; }, make: function (p) { return p.m; }, finish: function (p) { return [p.f]; }, color: function (p) { return p.col; }, price: function (p) { return Object.keys(PR).filter(function (k) { return p.p >= PR[k][1] && p.p <= PR[k][2]; }); }, sale: function (p) { return p.r > p.p ? ['1'] : []; } };
  var label = { type: function (v) { return VS.CATS[v] ? VS.CATS[v].n : v; }, make: function (v) { return A.makeBy[v] ? A.makeBy[v].n : v; }, finish: function (v) { return VS.FIN[v] || v; }, color: function (v) { return v; }, price: function (v) { return PR[v] ? PR[v][0] : v; }, sale: function () { return 'On sale'; } };
  var title = { type: 'Type', make: 'Make', finish: 'Finish or material', color: 'Color', price: 'Price', sale: 'Offers' };
  function match(p, skip) { return Object.keys(F).every(function (k) { return k === skip || !F[k].length || get[k](p).some(function (v) { return F[k].indexOf(v) > -1; }); }); }
  var panel = $('[data-filters]'), openState = {}, find = '';
  function facets() {
    var keep = document.activeElement && panel.contains(document.activeElement) ? document.activeElement : null, kid = keep && keep.dataset.f ? keep.dataset.f + '|' + keep.value : null, sc = {};
    $$('details', panel).forEach(function (d) { openState[d.dataset.k] = d.open; sc[d.dataset.k] = $('.f-list', d).scrollTop; });
    panel.innerHTML = Object.keys(F).map(function (k) {
      var all = {}, now = {}; base.forEach(function (p) { get[k](p).forEach(function (v) { all[v] = 1; now[v] = now[v] || 0; if (match(p, k)) now[v]++; }); }); F[k].forEach(function (v) { all[v] = 1; now[v] = now[v] || 0; });
      var vs = Object.keys(all); if (vs.length < 2 && k !== 'sale' && !F[k].length || !vs.length || k === 'sale' && scope.sale) return '';
      if (k === 'make') vs.sort(function (a, b) { return (b === A.st().make) - (a === A.st().make) || label.make(a).localeCompare(label.make(b)); }); else if (k !== 'price') vs.sort(function (a, b) { return now[b] - now[a]; }); else vs.sort();
      var op = k in openState ? openState[k] : k !== 'finish' || !!scope.c || F[k].length > 0;
      return '<details data-k="' + k + '"' + (op ? ' open' : '') + '><summary>' + title[k] + '</summary>' + (vs.length > 14 ? '<input type="search" class="f-find" data-find placeholder="Find a make" aria-label="Find a make" value="' + VS.esc(find) + '">' : '') + '<div class="f-list">' + vs.map(function (v) {
        return '<label class="' + (now[v] ? '' : 'zero') + '"' + (k === 'make' && find && label.make(v).toLowerCase().indexOf(find) < 0 ? ' hidden' : '') + '><input type="checkbox" data-f="' + k + '" value="' + v + '"' + (F[k].indexOf(v) > -1 ? ' checked' : '') + '>' + (k === 'color' ? '<span class="f-dot" style="--c:' + VS.HEX[v] + '"></span>' : '') + '<span>' + VS.esc(label[k](v)) + '</span><span>' + now[v] + '</span></label>';
      }).join('') + '</div></details>';
    }).join('') + '<div class="filters-foot"><button type="button" class="btn" data-filter-close></button></div>';
    Object.keys(sc).forEach(function (k) { var d = $('details[data-k="' + k + '"] .f-list', panel); if (d) d.scrollTop = sc[k]; });
    if (kid) $$('[data-f]', panel).forEach(function (i) { if (i.dataset.f + '|' + i.value === kid) i.focus({ preventScroll: true }); });
  }
  function draw(noFacets) {
    var mk = A.st().make, l = base.filter(function (p) { return match(p); }), s = { low: function (a, b) { return a.p - b.p; }, high: function (a, b) { return b.p - a.p; }, az: function (a, b) { return a.t.localeCompare(b.t); }, 'new': function (a, b) { return b.id - a.id; } }[sort] || function (a, b) { return (b.m.indexOf(mk) > -1) - (a.m.indexOf(mk) > -1) || (a.pop || 99) - (b.pop || 99) || b.id - a.id; };
    l.sort(s); if (!noFacets) facets();
    $('[data-count]').textContent = l.length + (l.length === 1 ? ' product' : ' products');
    $('[data-cards]').innerHTML = l.slice(0, shown).map(function (p) { return VS.card(p); }).join('');
    var ch = []; Object.keys(F).forEach(function (k) { F[k].forEach(function (v) { ch.push('<button type="button" data-chip="' + k + '|' + v + '" aria-label="Remove filter ' + VS.esc(label[k](v)) + '">' + VS.esc(label[k](v)) + '</button>'); }); });
    $('[data-chips]').innerHTML = ch.length ? ch.join('') + '<button type="button" class="clear" data-clear>Clear filters</button>' : '';
    $('[data-more]').innerHTML = !l.length ? '<div class="empty"><p>No products match. Remove a filter, or tell us what you are looking for.</p><p>' + (ch.length ? '<button type="button" class="btn" data-clear>Clear filters</button> ' : '<a class="btn" href="' + VS.url('shop') + '">Shop all parts</a> ') + '<a class="btn ghost" href="' + VS.url('contact-us') + '">Contact us</a></p></div>' : l.length > shown ? '<p>Showing ' + shown + ' of ' + l.length + '</p><button type="button" class="btn ghost" data-more-btn>Show ' + Math.min(PAGE, l.length - shown) + ' more</button>' : '';
    var fc = $('[data-filter-close]'); if (fc) fc.textContent = 'Show ' + l.length + (l.length === 1 ? ' product' : ' products');
    $$('[data-type]').forEach(function (a) { a.toggleAttribute('aria-current', F.type.length === 1 && F.type[0] === a.dataset.type); });
    $$('[data-fin]').forEach(function (a) { a.toggleAttribute('aria-current', F.finish.length === 1 && F.finish[0] === a.dataset.fin); });
    $$('[data-wish]').forEach(function (e) { e.setAttribute('aria-pressed', A.st().wish.indexOf(+e.dataset.wish) > -1); });
    var n = new URLSearchParams(); if (qs.get('s')) n.set('s', qs.get('s')); Object.keys(F).forEach(function (k) { if (F[k].length) n.set(k, F[k].join(',')); }); if (sort) n.set('sort', sort);
    try { history.replaceState(null, '', location.pathname + (String(n) ? '?' + n : '')); } catch (e) {}
  }
  panel.addEventListener('change', function (e) { var i = e.target; if (!i.dataset.f) return; var a = F[i.dataset.f], x = a.indexOf(i.value); if (x < 0) a.push(i.value); else a.splice(x, 1); shown = PAGE; draw(); });
  panel.addEventListener('input', function (e) { if (!e.target.matches('[data-find]')) return; find = e.target.value.trim().toLowerCase(); $$('label', e.target.closest('details')).forEach(function (l) { l.hidden = find && l.textContent.toLowerCase().indexOf(find) < 0; }); });
  $('[data-sort]').value = sort; $('[data-sort]').addEventListener('change', function () { sort = this.value; draw(true); });
  function toggle(o) { var fp = $('#filters'); if (o) fp.classList.add('open'); else if (fp.classList.contains('open') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) { fp.classList.add('closing'); setTimeout(function () { fp.classList.remove('open', 'closing'); }, 250); } else fp.classList.remove('open'); $('[data-filter-open]').setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (!o) $('[data-filter-open]').focus(); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#filters').classList.contains('open')) toggle(false); });
  document.addEventListener('click', function (e) {
    var t = e.target, c = t.closest('[data-chip]'); if (c) { var kv = c.dataset.chip.split('|'); F[kv[0]] = F[kv[0]].filter(function (v) { return v !== kv[1]; }); shown = PAGE; draw(); }
    if (t.closest('[data-clear]')) { Object.keys(F).forEach(function (k) { F[k] = []; }); shown = PAGE; draw(); }
    if (t.closest('[data-more-btn]')) { var was = shown; shown += PAGE; draw(true); var el = $$('.card h3 a')[was]; if (el) el.focus({ preventScroll: true }); }
    var ty = t.closest('[data-type]'); if (ty) { e.preventDefault(); var v = ty.dataset.type; F.type = F.type.length === 1 && F.type[0] === v ? [] : [v]; shown = PAGE; draw(); }
    var fi = t.closest('[data-fin]'); if (fi) { e.preventDefault(); var w = fi.dataset.fin; F.finish = F.finish.length === 1 && F.finish[0] === w ? [] : [w]; shown = PAGE; draw(); }
    if (t.closest('[data-filter-open]')) toggle(true); if (t.closest('[data-filter-close]')) toggle(false);
  });
  var last; A.on(function (st) { if (last !== st.make) { last = st.make; $('[data-sort]').options[0].text = st.make ? 'Your make first' : 'Best selling'; draw(); } });
})();

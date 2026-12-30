/* Shop, category and make pages: filters, sort, search results, load more. */
(function () {
  var A = APP, $ = A.$, $$ = A.$$, box = $('[data-list]'); if (!box) return;
  var scope = JSON.parse(box.dataset.list), qs = new URLSearchParams(location.search), PAGE = 24, shown = PAGE;
  var F = { type: [], make: [], color: [], finish: [], price: [], sale: [] }, sort = '', q = scope.q || qs.get('s') || '';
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
  var title = { type: 'Part', make: 'Brand', finish: 'Style', color: 'Color', price: 'Price', sale: 'Offers' };
  function match(p, skip) { return Object.keys(F).every(function (k) { return k === skip || !F[k].length || get[k](p).some(function (v) { return F[k].indexOf(v) > -1; }); }); }
  var panel = $('[data-filters]'), openState = {}, find = '', allMakes = false, strip = !!$('[data-type]'), finTiles = !!$('[data-fin]');
  var TOP = MAKES.slice().sort(function (a, b) { return b.k - a.k; }).map(function (m) { return m.s; });
  function n1(l) { return VS.uniq(l).length; }
  function facets() {
    var keep = document.activeElement && panel.contains(document.activeElement) ? document.activeElement : null, kid = keep && keep.dataset.f ? keep.dataset.f + '|' + keep.value : null, sc = {};
    $$('details', panel).forEach(function (d) { openState[d.dataset.k] = d.open; sc[d.dataset.k] = $('.f-list', d).scrollTop; });
    panel.innerHTML = '<div class="filters-top"><h2>Filters</h2><button type="button" class="icon-btn" data-filter-x aria-label="Close filters"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>' +
      (scope.m ? '<div class="f-brand"><span>Brand</span><strong>' + VS.esc(label.make(scope.m)) + '</strong><button type="button" class="link-btn" data-open="makes">Change</button></div>' : '') + Object.keys(F).map(function (k) {
      if (k === 'type' && strip || k === 'finish' && (finTiles || !scope.c && F.type.length !== 1 && !F.finish.length) || k === 'make' && scope.m) return '';
      var all = {}, now = {}; base.forEach(function (p) { get[k](p).forEach(function (v) { all[v] = 1; now[v] = now[v] || {}; if (match(p, k)) now[v][p.g || p.id] = 1; }); }); F[k].forEach(function (v) { all[v] = 1; now[v] = now[v] || {}; });
      Object.keys(now).forEach(function (v) { now[v] = Object.keys(now[v]).length; });
      var vs = Object.keys(all); if (vs.length < 2 && k !== 'sale' && !F[k].length || !vs.length || k === 'sale' && scope.sale) return '';
      if (k === 'finish' || k === 'color') vs = vs.filter(function (v) { return now[v] || F[k].indexOf(v) > -1; });
      var long = k === 'make' && vs.length > 14, few = {};
      if (long) { TOP.filter(function (v) { return now[v]; }).slice(0, 8).concat(F.make).forEach(function (v) { few[v] = 1; }); vs.sort(function (a, b) { return (allMakes ? 0 : (few[b] || 0) - (few[a] || 0)) || label.make(a).localeCompare(label.make(b)); }); }
      else if (k === 'make') vs.sort(function (a, b) { return label.make(a).localeCompare(label.make(b)); }); else if (k !== 'price') vs.sort(function (a, b) { return now[b] - now[a]; }); else vs.sort();
      var op = k in openState ? openState[k] : true;
      return '<details data-k="' + k + '"' + (op ? ' open' : '') + '><summary>' + title[k] + '</summary>' + (long ? '<input type="search" class="f-find" data-find placeholder="Find a brand" aria-label="Find a brand" value="' + VS.esc(find) + '">' : '') + '<div class="f-list' + (k === 'color' ? ' f-colors' : '') + (!long || allMakes || find ? ' all' : '') + '">' + vs.map(function (v) {
        return '<label class="' + (now[v] ? '' : 'zero') + (long && !few[v] ? ' xtra' : '') + '"' + (k === 'make' && find && label.make(v).toLowerCase().indexOf(find) < 0 ? ' hidden' : '') + '><input type="checkbox" data-f="' + k + '" value="' + v + '"' + (F[k].indexOf(v) > -1 ? ' checked' : '') + '>' + (k === 'color' ? '<span class="f-dot" style="--c:' + VS.HEX[v] + '"></span>' : '') + '<span>' + VS.esc(label[k](v)) + '</span><span>' + now[v] + '</span></label>';
      }).join('') + '<p class="f-none" hidden>No brand with that name.</p></div>' + (long ? '<button type="button" class="link-btn f-all" data-all-makes aria-expanded="' + allMakes + '">' + (allMakes ? 'Show fewer brands' : 'Show all ' + vs.length + ' brands') + '</button>' : '') + '</details>';
    }).join('') + '<div class="filters-foot"><button type="button" class="btn" data-filter-close></button></div>';
    Object.keys(sc).forEach(function (k) { var d = $('details[data-k="' + k + '"] .f-list', panel); if (d) d.scrollTop = sc[k]; });
    if (kid) $$('[data-f]', panel).forEach(function (i) { if (i.dataset.f + '|' + i.value === kid) i.focus({ preventScroll: true }); });
  }
  function draw(noFacets) {
    var mk = A.st().make, l = base.filter(function (p) { return match(p); }), s = { low: function (a, b) { return a.p - b.p; }, high: function (a, b) { return b.p - a.p; }, az: function (a, b) { return a.t.localeCompare(b.t); }, 'new': function (a, b) { return b.id - a.id; } }[sort] || function (a, b) { return (b.m.indexOf(mk) > -1) - (a.m.indexOf(mk) > -1) || (a.pop || 99) - (b.pop || 99) || b.id - a.id; };
    l.sort(s); l = VS.uniq(l); if (!noFacets) facets();
    $('[data-count]').textContent = l.length + (l.length === 1 ? ' product' : ' products');
    $('[data-cards]').innerHTML = l.slice(0, shown).map(function (p) { return VS.card(p, { color: F.color.length === 1 ? F.color[0] : null }); }).join('');
    var ch = []; Object.keys(F).forEach(function (k) { F[k].forEach(function (v) { ch.push('<button type="button" data-chip="' + k + '|' + v + '" aria-label="Remove filter ' + VS.esc(label[k](v)) + '">' + VS.esc(label[k](v)) + '</button>'); }); });
    $('[data-chips]').innerHTML = ch.length ? ch.join('') + '<button type="button" class="clear" data-clear>Clear filters</button>' : '';
    $('[data-more]').innerHTML = !l.length ? '<div class="empty"><p>No products match. Remove a filter, or tell us what you are looking for.</p><p>' + (ch.length ? '<button type="button" class="btn" data-clear>Clear filters</button> ' : '<a class="btn" href="' + VS.url('shop') + '">Shop all parts</a> ') + '<a class="btn ghost" href="' + VS.url('contact-us') + '">Contact us</a></p></div>' : l.length > shown ? '<p>Showing ' + shown + ' of ' + l.length + '</p><button type="button" class="btn ghost" data-more-btn>Show ' + Math.min(PAGE, l.length - shown) + ' more</button>' : '';
    var fc = $('[data-filter-close]'); if (fc) fc.textContent = 'Show ' + l.length + (l.length === 1 ? ' product' : ' products');
    $$('[data-type]').forEach(function (a) { var c = n1(base.filter(function (p) { return p.c === a.dataset.type && match(p, 'type'); })); a.lastElementChild.textContent = c; a.classList.toggle('zero', !c); });
    $$('[data-qf]').forEach(function (b) { var k = b.dataset.qf, v = F[k]; if (!v) return; b.classList.toggle('on', !!v.length); $('span', b).textContent = v.length ? v.length === 1 ? label[k](v[0]) : title[k] + ' (' + v.length + ')' : title[k]; b.hidden = !$('details[data-k="' + k + '"]', panel); });
    $$('[data-type]').forEach(function (a) { a.toggleAttribute('aria-current', F.type.length === 1 && F.type[0] === a.dataset.type); });
    $$('[data-fin]').forEach(function (a) { a.toggleAttribute('aria-current', F.finish.length === 1 && F.finish[0] === a.dataset.fin); });
    $$('[data-wish]').forEach(function (e) { e.setAttribute('aria-pressed', A.st().wish.indexOf(+e.dataset.wish) > -1); });
    var n = new URLSearchParams(); if (qs.get('s')) n.set('s', qs.get('s')); Object.keys(F).forEach(function (k) { if (F[k].length) n.set(k, F[k].join(',')); }); if (sort) n.set('sort', sort);
    try { history.replaceState(null, '', location.pathname + (String(n) ? '?' + n : '')); } catch (e) {}
  }
  panel.addEventListener('change', function (e) { var i = e.target; if (!i.dataset.f) return; var a = F[i.dataset.f], x = a.indexOf(i.value); if (x < 0) a.push(i.value); else a.splice(x, 1); shown = PAGE; draw(); });
  panel.addEventListener('input', function (e) { if (!e.target.matches('[data-find]')) return; find = e.target.value.trim().toLowerCase(); var d = e.target.closest('details'), hit = 0; $('.f-list', d).classList.toggle('all', !!find || allMakes); $$('label', d).forEach(function (l) { l.hidden = !!find && l.children[1].textContent.toLowerCase().indexOf(find) < 0; if (!l.hidden) hit++; }); $('.f-none', d).hidden = hit > 0; $('.f-all', d).hidden = !!find; });
  $('[data-sort]').value = sort; $('[data-sort]').addEventListener('change', function () { sort = this.value; draw(true); });
  /* phone: each button in the bar opens the panel on its own part */
  var opener;
  function toggle(o, k) {
    var fp = $('#filters');
    if (o) { fp.classList.remove('closing'); fp.classList.add('open'); if (k) $$('details', panel).forEach(function (d) { d.open = d.dataset.k === k; }); fp.scrollTop = 0; $('[data-filter-x]').focus(); }
    else if (!fp.classList.contains('open')) return;
    else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { fp.classList.add('closing'); setTimeout(function () { fp.classList.remove('open', 'closing'); }, 250); } else fp.classList.remove('open');
    document.body.style.overflow = o ? 'hidden' : ''; if (opener) { opener.setAttribute('aria-expanded', !!o); if (!o) { opener.focus({ preventScroll: true }); var y = $('[data-qbar]').offsetTop; if (window.scrollY > y) window.scrollTo(0, y); } }
  }
  document.addEventListener('brandpick', function (e) { if (scope.m) return; e.preventDefault(); F.make = [e.detail]; shown = PAGE; draw(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#filters').classList.contains('open')) toggle(false); });
  document.addEventListener('click', function (e) {
    var t = e.target, c = t.closest('[data-chip]'); if (c) { var kv = c.dataset.chip.split('|'); F[kv[0]] = F[kv[0]].filter(function (v) { return v !== kv[1]; }); shown = PAGE; draw(); }
    if (t.closest('[data-clear]')) { Object.keys(F).forEach(function (k) { F[k] = []; }); shown = PAGE; draw(); }
    if (t.closest('[data-more-btn]')) { var was = shown; shown += PAGE; draw(true); var el = $$('.card h3 a')[was]; if (el) el.focus({ preventScroll: true }); }
    var ty = t.closest('[data-type]'); if (ty) { e.preventDefault(); var v = ty.dataset.type; F.type = F.type.length === 1 && F.type[0] === v ? [] : [v]; shown = PAGE; draw(); }
    var fi = t.closest('[data-fin]'); if (fi) { e.preventDefault(); var w = fi.dataset.fin; F.finish = F.finish.length === 1 && F.finish[0] === w ? [] : [w]; shown = PAGE; draw(); }
    var fo = t.closest('[data-qf]'); if (fo && F[fo.dataset.qf]) { opener = fo; toggle(true, fo.dataset.qf); } if (t.closest('[data-filter-close],[data-filter-x]')) toggle(false);
    if (t.closest('[data-all-makes]')) { allMakes = !allMakes; facets(); $('[data-all-makes]').focus({ preventScroll: true }); }
  });
  var last; A.on(function (st) { if (last !== st.make) { last = st.make; $('[data-sort]').options[0].text = st.make ? 'Your brand first' : 'Best selling'; draw(); } });
})();

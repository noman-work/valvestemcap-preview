// Page templates. One function per page type, close to how a WooCommerce theme splits its files.
let VS, X;
const e = s => VS.esc(s);
const cnt = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const COMBOS = [
  ['bundle-license-plate-frame-valve-caps', ['frames', 'caps'], 15], ['bundle-license-plate-frame-bolts', ['frames', 'bolts'], 15], ['bundle-license-plate-frame-keychain', ['frames', 'keys'], 15],
  ['bundle-frame-valve-caps-keychain', ['frames', 'caps', 'keys'], 15], ['bundle-frame-valve-caps-bolts', ['frames', 'caps', 'bolts'], 15], ['bundle-frame-keychain-bolts', ['frames', 'keys', 'bolts'], 15],
  ['bundle-valve-cap-keychain', ['caps', 'keys'], 10], ['bundle-2-tire-valve-cap-sets', ['caps', 'caps'], 10], ['bundle-2-keychain-sets', ['keys', 'keys'], 10],
  ['bundle-2-sunglasses-holders', ['clips', 'clips'], 10], ['bundle-2-ashtrays', ['ashtrays', 'ashtrays'], 10], ['bundle-2-air-fresheners', ['fresh', 'fresh'], 10]];
const TWO = { caps: '2 sets of valve caps', keys: '2 keychains', clips: '2 sunglasses holders', ashtrays: '2 ashtrays', fresh: '2 air fresheners' };
const comboName = c => { if (c[0] === c[1]) return TWO[c[0]]; const s = c.map(k => VS.CATS[k].one.toLowerCase()).join(' + '); return s[0].toUpperCase() + s.slice(1); };
const BUNDLE_IMG = { 'frames,caps': 22146, 'frames,bolts': 22130, 'frames,keys': 22162, 'frames,caps,keys': 22178, 'frames,caps,bolts': 22194, 'frames,keys,bolts': 22210, 'caps,keys': 22034, 'caps,caps': 22050, 'keys,keys': 22066, 'clips,clips': 22082, 'ashtrays,ashtrays': 22098, 'fresh,fresh': 22114 };
const PHONE = '+1 213-924-0944', MAIL = 'support@valvestemcap.com', ADDR = '2475 Broadway, San Francisco, CA 94115, USA';
const ic = {
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.200a4.300 4.300 0 0 1 7.500 2.600C19.500 15.400 12 20 12 20z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.500l2.300 11h10l2-7.500H6.500"/><circle cx="9" cy="19.500" r="1.400"/><circle cx="16.500" cy="19.500" r="1.400"/></svg>',
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.800"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/></svg>',
  box: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>'
};
const byCat = k => X.slim.filter(p => p.c === k);
const U = l => VS.uniq(l); // 1 per part: the same part in another color counts once
const from = l => Math.min(...l.map(p => p.p));
const items = () => X.slim.filter(p => p.c !== 'bundles');
const u = (p, q) => VS.url(p, q);
const catUrl = k => u('product-category/' + VS.CATS[k].s);

const partStrip = (l, t) => `<div class="wrap"><ul class="type-strip">${VS.RANGE.concat('badges', 'belt', 'stickers').map(c => { const q = l.filter(p => p.c === c); if (!q.length) return ''; const b = VS.pick(l, t, c) || q[0]; return `<li><a href="?type=${c}" data-type="${c}"><span class="slot-pic k-${b.k}"><img src="${VS.img(b.i)}" alt="" width="360" height="360"></span><span>${VS.CATS[c].nav}</span><span>${U(q).length}</span></a></li>`; }).join('')}</ul></div>`;
export function layout(ctx, pg, body, root) {
  const nav = ['caps', 'keys', 'frames', 'bolts', 'clips', 'ashtrays', 'hangers', 'fresh', 'badges', 'belt', 'stickers'];
  const js = ['data', 'core', 'app', ...(pg.js || [])];
  return `<!DOCTYPE html>
<html lang="en-US" data-root="${root}" data-v="${X.imgVer}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(pg.title)}${pg.path ? ' | Valve Stem Cap' : ''}</title>
<meta name="description" content="${e(pg.desc || pg.title)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="${root}assets/photos/icon.png?v=${X.imgVer}">
<link rel="stylesheet" href="${root}assets/site.css?v=${X.ver}">
</head>
<body class="${pg.cls || ''}">
<a class="skip" href="#main">Skip to content</a>
<div class="promo"><div class="wrap"><p><strong>Free shipping</strong> on every order</p><p><a href="${u('sale')}">${saleList().length} parts on sale</a></p><p class="hide-s"><a href="${u('bundle-deals')}">Save 15% on a matching set</a></p></div></div>
<header class="site-head">
  <div class="wrap head-row">
    <button type="button" class="icon-btn menu-btn" data-open="menu" aria-label="Open menu">${ic.menu}</button>
    <a class="logo" href="${u('')}"><img src="${root}assets/photos/logo.webp?v=${X.imgVer}" width="120" height="78" alt="Valve Stem Cap home"></a>
    <form class="search" role="search" action="${u('shop')}" data-search>
      <label class="vh" for="q">Search products</label>
      <input id="q" name="s" type="search" autocomplete="off" placeholder="Try: Porsche keychain" aria-controls="sugg">
      <button aria-label="Search">${ic.search}</button>
      <div class="sugg" id="sugg" hidden></div>
    </form>
    <button type="button" class="make-btn" data-open="makes"><span class="cap-dot" aria-hidden="true"></span><span><span class="make-lab">Brand</span> <strong data-make-name>Brands</strong></span></button>
    <a class="icon-btn" href="${u('my-account-2')}" aria-label="My account">${ic.user}</a>
    <a class="icon-btn hide-s" href="${u('wishlist')}" aria-label="Wishlist">${ic.heart}<span class="count" data-wish-count hidden></span></a>
    <button type="button" class="icon-btn" data-open="cart" aria-label="Open cart">${ic.cart}<span class="count" data-cart-count hidden></span></button>
  </div>
  <nav class="wrap main-nav" aria-label="Main">
    ${VS.RANGE.map(k => `<a href="${catUrl(k)}"${pg.cat === k ? ' aria-current="page"' : ''}>${VS.CATS[k].nav}</a>`).join('')}
    <a href="${u('bundle-deals')}"${pg.path === 'bundle-deals' ? ' aria-current="page"' : ''}>Sets</a>
    <a class="nav-sale" href="${u('sale')}"${pg.path === 'sale' ? ' aria-current="page"' : ''}>Sale</a>
    <a href="${u('shop')}"${pg.path === 'shop' ? ' aria-current="page"' : ''}>Shop all</a>
  </nav>
</header>
<main id="main">
${body}
</main>
<footer class="site-foot">
  <div class="knurl" aria-hidden="true"></div>
  <div class="wrap foot-grid">
    <div class="foot-lead"><p class="foot-name">Valve Stem Cap</p>
      <p>Questions about an order or a part? Write to us and we reply within 24 hours on business days.</p>
      <p><a href="mailto:${MAIL}">${MAIL}</a><br><a href="tel:+12139240944">${PHONE}</a><br>${ADDR}</p></div>
    <div><h2>Shop</h2><ul>${nav.map(k => `<li><a href="${catUrl(k)}">${VS.CATS[k].n}</a></li>`).join('')}<li><a href="${u('sale')}">Sale</a></li><li><a href="${u('bundle-deals')}">Sets</a></li></ul></div>
    <div><h2>Help</h2><ul><li><a href="${u('order-tracking')}">Track an order</a></li><li><a href="${u('faqs')}">Questions and answers</a></li><li><a href="${u('contact-us')}">Contact us</a></li><li><a href="${u('about-us')}">About us</a></li><li><a href="${u('blog')}">Blog</a></li><li><a href="${u('my-account-2')}">My account</a></li><li><a href="https://www.facebook.com/Cardopes-103289855275366" rel="noopener" target="_blank">Facebook</a></li></ul></div>
    <div><h2>Policies</h2><ul><li><a href="${u('shipping-policy')}">Shipping</a></li><li><a href="${u('return-and-refund-policy')}">Returns and refunds</a></li><li><a href="${u('refund-policy')}">Refund policy</a></li><li><a href="${u('billing-terms-conditions')}">Billing terms</a></li><li><a href="${u('terms-of-service-2')}">Terms of service</a></li><li><a href="${u('privacy-policy')}">Privacy</a></li></ul></div>
  </div>
  <div class="wrap foot-end"><p>© 2026 Valvestemcap</p><p>We accept Visa, Mastercard, American Express and Cartes Bancaires.</p></div>
</footer>

<dialog class="sheet left menu" id="menu" aria-label="Menu">
  <div class="menu-head"><a href="${u('')}"><img src="${root}assets/photos/logo.webp?v=${X.imgVer}" width="92" height="60" alt="Valve Stem Cap home"></a><button type="button" class="icon-btn" data-close aria-label="Close menu">${ic.close}</button></div>
  <button type="button" class="make-btn menu-make" data-open="makes"><span class="cap-dot" aria-hidden="true"></span><span><span class="make-lab">Brand</span> <strong data-make-name>Brands</strong></span></button>
  <div class="menu-deals"><a class="is-sale" href="${u('sale')}"><strong>Sale</strong><span>${saleList().length} parts</span></a><a href="${u('bundle-deals')}"><strong>Sets</strong><span>10 to 15% off</span></a></div>
  <nav aria-label="Your account"><h2 class="vh">You</h2><ul class="menu-you"><li><a href="${u('my-account-2')}">${ic.user}<span data-acc-label>Sign in</span></a></li><li><a href="${u('order-tracking')}">${ic.box}<span>Track an order</span></a></li><li><a href="${u('wishlist')}">${ic.heart}<span>Wishlist</span></a></li></ul></nav>
  <nav aria-label="Parts"><h2>Shop by part</h2><ul class="menu-parts">${VS.RANGE.map(k => { const p = VS.pick(X.slim, DEF, k); return `<li><a href="${catUrl(k)}"${pg.cat === k ? ' aria-current="page"' : ''}><img class="k-${p.k}" src="${VS.img(p.i)}" alt="" width="64" height="64" loading="lazy"><strong>${VS.CATS[k].nav}</strong><span>from ${VS.money(from(byCat(k)))}</span></a></li>`; }).join('')}</ul>
  <ul class="menu-rows"><li><a href="${u('shop')}">Shop all parts</a></li>${['badges', 'belt', 'stickers'].map(k => `<li><a href="${catUrl(k)}">${VS.CATS[k].n}</a></li>`).join('')}</ul></nav>
  <nav aria-label="Help"><h2>Help</h2><ul class="menu-rows"><li><a href="${u('faqs')}">Questions and answers</a></li><li><a href="${u('shipping-policy')}">Shipping</a></li><li><a href="${u('return-and-refund-policy')}">Returns</a></li><li><a href="${u('contact-us')}">Contact us</a></li></ul><p class="menu-mail"><a href="mailto:${MAIL}">${MAIL}</a></p></nav>
</dialog>
<dialog class="sheet right" id="cart" aria-label="Cart">
  <div class="sheet-head"><h2>Your cart</h2><button type="button" class="icon-btn" data-close aria-label="Close cart">${ic.close}</button></div>
  <div data-mini-cart></div>
</dialog>
<dialog class="sheet right" id="makes" aria-label="Choose a brand">
  <div class="sheet-head"><h2>Choose a brand</h2><button type="button" class="icon-btn" data-close aria-label="Close">${ic.close}</button></div>
  <label class="field"><span>Find a brand</span><input type="search" data-make-filter autocomplete="off"></label>
  <button type="button" class="btn ghost" data-make-clear hidden>Show all brands again</button>
  <div class="make-list" data-make-list></div>
</dialog>
<div class="toast" role="status" aria-live="polite" data-toast></div>
${js.map(j => `<script src="${root}assets/js/${j}.js?v=${X.ver}"></script>`).join('\n')}
</body>
</html>`;
}

const crumbs = l => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${[['Home', ''], ...l].map(([t, p], i, a) => `<li>${i < a.length - 1 ? `<a href="${u(p)}">${e(t)}</a>` : `<span aria-current="page">${e(t)}</span>`}</li>`).join('')}</ol></nav>`;

/* ---------- home ---------- */
const DEF = 'porsche';
const makeOptions = () => [['Cars', 'car'], ['Motorcycles and scooters', 'bike'], ['Wheels, tires and tuners', 'wheel']].map(([t, g]) => `<optgroup label="${t}">${X.makes.filter(m => m.g === g).map(m => `<option value="${m.s}">${e(m.n)}</option>`).join('')}</optgroup>`).join('');
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.500 12.500 5 5 10-11"/></svg>';
const saleList = () => U(X.slim.filter(p => p.sale && p.r > p.p).sort((a, b) => (b.r - b.p) - (a.r - a.p)));
const QA = () => [
  ['Will the caps fit my car?', '<p>Yes, if your tires have standard valve stems, which most cars, trucks and SUVs do. You screw the caps on by hand.</p>'],
  ['How many caps are in a set?', '<p>5. One for each wheel and 1 spare.</p>'],
  ['What does shipping cost?', `<p>Nothing. Shipping is free on every order, with no minimum. You get a tracking number by email. See the <a href="${u('shipping-policy')}">shipping policy</a>.</p>`],
  ['Can I send it back?', `<p>Yes, within 30 days, if it is new and unused. Sale items cannot be refunded. See the <a href="${u('return-and-refund-policy')}">return policy</a>.</p>`],
  ['Do I need an account?', '<p>No. Add parts to your cart and check out with your email and address.</p>']];
const qaHtml = () => QA().map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary>${a}</details>`).join('');
const mixed = l => { const n = {}; return l.filter(p => (n[p.m[0]] = (n[p.m[0]] || 0) + 1) < 3); };
function home() {
  const all = items(), nMakes = X.makes.length, P = id => X.slim.find(p => p.id === id), sale = saleList();
  const best = X.slim.filter(p => p.pop).sort((a, b) => a.pop - b.pop);
  const groups = [['Motorcycles and scooters', 'bike'], ['Wheels, tires and tuners', 'wheel']];
  const cars = X.makes.filter(m => m.g === 'car'), topCars = cars.slice().sort((a, b) => b.count - a.count).slice(0, 18).sort((a, b) => a.n.localeCompare(b.n));
  const mk = m => `<li><a href="${u('product-tag/' + m.s)}">${e(m.n)}</a> <span>${m.count}</span></li>`;
  return `
<section class="hero"><div class="wrap hero-grid">
  <div class="hero-text">
    <h1>Car accessories with your car's badge</h1>
    <p class="hero-sub">Valve caps, keychains, plate frames and more for ${nMakes} brands. From ${VS.money(from(all))}, with free shipping.</p>
    <div class="hero-pick">
      <label class="field"><span>Brand</span><select data-make-select><option value="">All ${nMakes} brands</option>${makeOptions()}</select></label>
      <label class="field"><span>Part</span><select data-part-select><option value="">All parts</option>${VS.RANGE.map(k => `<option value="${k}">${VS.CATS[k].nav}</option>`).join('')}</select></label>
      <a class="btn big" data-hero-go href="${u('shop')}">Show ${U(all).length} parts</a></div>
  </div>
  <div class="hero-pics"><img src="${pic('valve.webp')}" alt="Metal valve cap with a badge, screwed onto a wheel" width="800" height="800"><img src="${pic('keys-side.webp')}" alt="Carbon fiber keychain hanging next to a car key" width="790" height="815"><img src="${pic('plates.webp')}" alt="3 carbon fiber plate frames with brand logos" width="798" height="732"></div>
</div></section>

<section class="why" aria-label="Why buy here"><ul class="wrap">
  <li>${tick}<span><strong>Free shipping</strong> No minimum order</span></li>
  <li>${tick}<span><strong>Handled in 0 to 1 business days</strong> Tracking by email</span></li>
  <li>${tick}<span><strong>30 days to return</strong> New and unused items, not sale items</span></li>
  <li>${tick}<span><strong>Card or PayPal</strong> No account needed</span></li>
</ul></section>

<section class="wrap parts-sec" aria-labelledby="h-parts"><h2 id="h-parts">Shop by part</h2>
  <ul class="spots">${VS.RANGE.map(c => { const p = VS.pick(X.slim, DEF, c); return `<li><a href="${catUrl(c)}" data-spot="${c}"><span class="spot-pic"><img class="k-${p.k}" src="${VS.img(p.i)}" alt="" width="360" height="360"></span><strong>${VS.CATS[c].nav}</strong><span class="spot-p">${cnt(U(byCat(c)).length, 'design')}</span></a></li>`; }).join('')}</ul>
</section>

<section class="wrap makes-sec" aria-labelledby="h-makes">
  <div class="sec-head"><h2 id="h-makes">Shop by brand</h2><label class="brand-find"><span class="vh">Find your brand</span><input type="search" data-brand-find placeholder="Find your brand" autocomplete="off"></label></div>
  <div data-brand-out hidden aria-live="polite"></div><div data-brand-all>
  <ul class="make-top">${topCars.map(m => `<li><a href="${u('product-tag/' + m.s)}"><strong>${e(m.n)}</strong><span>${m.count} parts</span></a></li>`).join('')}</ul>
  <details class="make-more"><summary>Show all ${nMakes} brands</summary>
  <div class="make-group"><h3>Cars</h3><ul>${cars.map(mk).join('')}</ul></div>
  ${groups.map(([t, g]) => `<div class="make-group"><h3>${t}</h3><ul>${X.makes.filter(m => m.g === g).map(mk).join('')}</ul></div>`).join('')}
  <div class="make-group"><h3>Flags, teams and characters</h3><p><a href="${u('product-tag/other-brands')}">${U(all.filter(p => p.o)).length} other designs</a>, such as skulls, the US and Canadian flags, and sports teams.</p></div></details></div>
</section>

<section class="wrap best" aria-labelledby="h-best">
  <div class="sec-head"><h2 id="h-best">Best sellers</h2><a href="${u('shop')}">Shop all ${U(all).length} parts</a></div>
  <ul class="cards">${mixed(U(best)).slice(0, 8).map(p => VS.card(p)).join('')}</ul>
</section>

<section class="wrap incar" aria-labelledby="h-incar"><h2 id="h-incar">See them up close</h2>
  <ul>${[['fresh', 'vent.webp', 'Air fresheners on the air vents'], ['clips', 'visor.webp', 'Sunglasses holder on the sun visor'], ['hangers', 'hanger.webp', 'Headrest hanger with a metal hook'], ['ashtrays', 'ashtray.webp', 'Brown LED ashtray on a glass table']].map(([c, f, t]) => `<li><a href="${catUrl(c)}"><img src="${pic(f)}" alt="${t}" width="800" height="800" loading="lazy"><span><strong>${VS.CATS[c].nav}</strong><span>from ${VS.money(from(byCat(c)))}</span></span></a></li>`).join('')}</ul>
</section>

<section class="mix" aria-labelledby="h-mix" data-mix>
  <div class="wrap mix-grid">
    <div class="mix-text"><h2 id="h-mix">Match the set, save 10 to 15%</h2>
      <p>Tick the parts you want. Any set with a plate frame is 15% off. Valve caps with a keychain are 10% off.</p>
      <fieldset class="mix-opts"><legend class="vh">Parts in the set</legend>${['caps', 'keys', 'frames', 'bolts'].map(k => `<label><input type="checkbox" value="${k}"${k === 'frames' || k === 'caps' ? ' checked' : ''}><span>${VS.CATS[k].one}</span></label>`).join('')}</fieldset>
      <p><a href="${u('bundle-deals')}">See all 12 sets</a></p></div>
    <div class="mix-out" data-mix-out></div>
  </div>
</section>

<section class="wrap sale-sec" aria-labelledby="h-sale">
  <div class="sec-head"><h2 id="h-sale">On sale now: ${sale.length} parts</h2><a href="${u('sale')}">See the whole sale</a></div>
  <ul class="cards rail">${sale.slice(0, 10).map(p => VS.card(p)).join('')}</ul>
</section>



<section class="ask"><div class="wrap ask-grid"><div><h2>Questions before you buy</h2><p>Not sure about a part? Send us your make, model and year. We reply within 24 hours on business days.</p><p><a class="btn ghost" href="${u('contact-us')}">Ask the shop</a></p></div><div class="prose">${qaHtml()}</div></div></section>`;
}
const pic = f => VS.img(0).replace(/assets.*/, 'assets/photos/' + f + '?v=' + X.imgVer);

/* ---------- listing ---------- */
const CATTXT = {
  caps: 'Sets of 5: one cap per wheel and 1 spare. Choose a badge, an engraving, chrome or color.', keys: 'Carbon fiber, braided leather, chrome and all-metal keychains, plus covers for key fobs and key cards.',
  frames: 'Carbon fiber frames for US and Canadian license plates. Buy 1 for the back, or 2 for both ends.', bolts: 'Packs of plate bolts in black or silver. Most packs have 4 bolts and 3 sets of screws.',
  clips: 'Clips for the sun visor in plastic, metal or chrome alloy. They keep your sunglasses where you can reach them.', ashtrays: 'Lidded ashtrays with an LED light. They stand in the cup holder.',
  hangers: 'Hooks that hang from the headrest and hold bags and shopping. Choose 1 or 2 hooks, in black or grey.', fresh: 'Magnetic vent clips in 4 colors. Each comes with 3 scented refills.',
  badges: 'Emblem sets for the hood, trunk, steering wheel and wheel centers.', belt: 'Soft pads for the shoulder part of the seat belt, sold in pairs.', stickers: 'Vinyl stickers for your car.', bundles: 'Ready-made sets at one price. Choose your make and add the set to your cart.'
};
const HEADPIC = { caps: 'valve.webp', keys: 'keys-side.webp', frames: 'plates.webp', bolts: 'bolts.webp', clips: 'visor.webp', fresh: 'vent.webp', ashtrays: 'ashtray.webp', hangers: 'hanger.webp', belt: 'belt.webp', badges: 'emblem.webp' };
function listing({ h1, text, list, scope, trail, extra = '', after = '', count }) {
  list = U(list.slice().sort((a, b) => (a.pop || 99) - (b.pop || 99) || b.id - a.id));
  const bm = scope.m && !scope.q && X.makes.find(m => m.s === scope.m);
  const hp = HEADPIC[scope.c];
  return `${hp ? `<div class="wrap">${crumbs(trail)}<div class="cat-head"><div><h1>${e(h1)}</h1><p>${text}</p></div><img src="${pic(hp)}" alt="" width="800" height="800"></div></div>` : `<div class="wrap list-head">${crumbs(trail)}<h1>${e(h1)}</h1>${text ? `<p>${text}</p>` : ''}</div>`}${extra}
<div class="wrap list-grid" data-list='${JSON.stringify(scope)}'>
  <aside class="filters" id="filters" aria-label="Filters"><div class="filters-in" data-filters></div></aside>
  <div class="results">
    <div class="qbar" data-qbar role="group" aria-label="Filters">${[['make', 'Brand'], ['color', 'Color'], ['price', 'Price'], ['finish', 'Style']].map(([k, t]) => k === 'make' && bm ? `<button type="button" class="on" data-open="makes"><span>${e(bm.n)}</span></button>` : `<button type="button" data-qf="${k}" aria-expanded="false" aria-controls="filters"${k === 'finish' ? ' hidden' : ''}><span>${t}</span></button>`).join('')}</div>
    <div class="list-bar"><p data-count role="status">${cnt(count ?? list.length, 'product')}</p>
      <label class="sort"><span>Sort by</span><select data-sort><option value="">Best selling</option><option value="new">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="az">Name, A to Z</option></select></label></div>
    <div class="chips" data-chips></div>
    <ul class="cards" data-cards>${list.slice(0, 24).map(p => VS.card(p)).join('')}</ul>
    <div class="more" data-more></div>
  </div>
</div>${after}`;
}
const finStrip = (k, l) => `<div class="wrap"><ul class="type-strip fin">${[...new Set(l.map(p => p.f))].map(f => [f, l.filter(p => p.f === f)]).sort((a, b) => b[1].length - a[1].length).map(([f, q]) => { const b = q.find(p => p.pop) || q[0]; return `<li><a href="?finish=${f}" data-fin="${f}"><span class="slot-pic k-${b.k}"><img src="${VS.img(b.i)}" alt="" width="360" height="360"></span><span>${VS.FIN[f]}</span><span>from ${VS.money(from(q))}</span></a></li>`; }).join('')}</ul></div>`;
function keyTable() {
  const keyRows = [['carbon-metal', 20000, '8.2 × 3.0 cm, about 30 g'], ['carbon', 4754, '3 × 1 in'], ['braided', 4101, 'About 5 in long'], ['chrome-leather', 4672, 'About 4 × 3 in'], ['metal', 15922, '3 to 3.5 in long']], P = id => X.slim.find(p => p.id === id);
  return `<section class="wrap compare" aria-labelledby="h-keys"><div><h2 id="h-keys">Compare the keychains</h2><p>The size, weight and price change with the material.</p></div>
  <div class="table-x"><table><thead><tr><th scope="col"><span class="vh">Photo</span></th><th scope="col">Material</th><th scope="col">Size</th><th scope="col">Colors</th><th scope="col" class="num">Designs</th><th scope="col" class="num">From</th></tr></thead><tbody>
  ${keyRows.map(([f, id, size]) => { const l = byCat('keys').filter(p => p.f === f), cols = [...new Set(l.flatMap(p => p.col))]; return `<tr><td class="cmp-pic"><img src="${VS.img(P(id).i)}" class="k-${P(id).k}" alt="" width="360" height="360" loading="lazy"></td><th scope="row"><a href="?finish=${f}">${VS.FIN[f]}</a></th><td>${size}</td><td>${cols.map(c => `<span class="chip-c"><i style="--c:${VS.HEX[c]}"></i>${c}</span>`).join(' ')}</td><td class="num">${l.length}</td><td class="num">${VS.money(from(l))}</td></tr>`; }).join('')}
  </tbody></table></div></section>`;
}

/* ---------- product ---------- */
function product(p) {
  const s = X.slim.find(x => x.id === p.id), cat = VS.CATS[p.c], inf = { ...X.info[p.f] };
  let facts = (inf.f || []).slice(), d = inf.d;
  if (p.f === 'bolts-black' || p.f === 'bolts-silver') { if (!/4pcs/i.test(p.src)) facts = facts.filter(f => f[0] !== 'In the pack').concat([['Included', '3 sets of screws']]); if (/50th/.test(p.src)) facts = facts.filter(f => f[0] !== 'In the pack'); }
  if (p.f === 'chrome-leather' && /Keychain/.test(p.src)) facts = [['Size', 'About 5 in long'], ['Material', 'Chrome metal and leather']];
  if (p.f === 'chrome-leather' && facts[0][1].startsWith('About 5')) d = 'A leather strap with a chrome metal holder and key ring.';
  if (p.f === 'metal') facts = /^Zinc/.test(p.src) ? [['Size', '8.5 × 2.5 cm (about 3.3 × 1 in)'], ['Material', 'Zinc alloy']] : [['Size', '3 × 0.5 in'], ['Material', 'Metal alloy']];
  if (p.f === 'cover') { if (/Card/.test(p.src)) { d = 'A leather cover for a Tesla key card, with a metal ring.'; facts = [['Material', 'Leather'], ['Holds', 'A Tesla key card. The card is not included']]; } else { d = 'A cover that slips over your own Mercedes-Benz key fob. Choose the design on the back.'; facts = [['Material', 'ABS plastic and aluminum'], ['Included', 'The cover only, with no key inside'], ['Fit', p.fit]]; } }
  if (p.c === 'bundles') { const c = COMBOS.find(c => BUNDLE_IMG[c[1].join()] === p.id); facts = [['In the set', c[1][0] === c[1][1] ? TWO[c[1][0]] : c[1].map(k => VS.CATS[k].one.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')]]; }
  if (p.fit && p.m.length && p.c !== 'keys' && p.f !== 'cover') facts = [['Design', p.fit], ...facts.filter(f => f[0] !== 'Design' || /engraved/i.test(f[1])).map(f => f[0] === 'Design' ? ['How it is made', f[1]] : f)];
  const gal = p.img.length ? p.img : [p.card];
  const mk = p.m[0], mn = mk && X.makes.find(m => m.s === mk).n;
  const set = mk ? VS.RANGE.filter(c => c !== p.c).map(c => VS.pick(X.slim, mk, c)).filter(Boolean) : [];
  const like = U(X.slim.filter(x => x.c === p.c && x.id !== p.id && !(s.g && x.g === s.g) && x.f === p.f).sort((a, b) => (b.m[0] === mk) - (a.m[0] === mk) || Math.abs(a.id - p.id) - Math.abs(b.id - p.id))).slice(0, 4);
  const opt = (a, i) => a.n === 'Color'
    ? `<fieldset class="opt"><legend>Color: <strong data-opt-name></strong></legend><div class="opt-row">${a.o.map(o => `<label class="opt-c" title="${e(o)}"><input type="radio" name="o${i}" value="${e(o)}"><span style="--c:${VS.swatchBg(o)}"></span><span class="vh">${e(o)}</span></label>`).join('')}</div></fieldset>`
    : a.n === 'Make' ? `<label class="field opt"><span>Brand</span><select data-opt="${i}"><option value="">Choose a brand</option>${a.o.map(o => `<option>${e(o)}</option>`).join('')}</select></label>`
      : `<fieldset class="opt"><legend>${e(a.n)}</legend><div class="opt-row">${a.o.map(o => `<label class="opt-t"><input type="radio" name="o${i}" value="${e(o)}"><span>${e(o.replace('1 Pcs', '1 frame').replace('2 Pcs', '2 frames').replace('1 pc', '1 piece').replace('2 pcs', '2 pieces'))}</span></label>`).join('')}</div></fieldset>`;
  return `<div class="wrap">${crumbs([[cat.n, 'product-category/' + cat.s], [p.t, '']])}</div>
<div class="wrap pdp" data-pdp="${p.id}">
  <div class="gal"><div class="gal-main k-${p.gk[0] || p.k}" data-gal-main><img src="${VS.img(gal[0], 1)}" alt="${e(p.t)}" width="600" height="600"></div>
  ${gal.length > 1 ? `<div class="gal-thumbs">${gal.map((g, i) => `<button type="button" data-gal="${g}" data-k="${p.gk[i]}" aria-label="Photo ${i + 1}"${i ? '' : ' aria-current="true"'}><img class="k-${p.gk[i]}" src="${VS.img(g)}" alt="" width="90" height="90" loading="lazy"></button>`).join('')}</div>` : ''}</div>
  <div class="buy">
    <h1>${e(p.t)}</h1>
    <p class="buy-price"><span class="price big" data-price>${VS.priceHtml(s)}</span><span class="saving" data-saving>${s.r > s.p && s.hi === s.p ? 'You save ' + VS.money(s.r - s.p) : ''}</span>${s.pop && s.pop <= 20 ? '<span class="best-tag">Best seller</span>' : ''}</p>
    <p class="lede">${d}</p>
    ${VS.siblings(s).length > 1 ? `<div class="opt" role="group" aria-label="Color"><p class="opt-l">Color: <span>${s.col[0]}</span></p><div class="opt-row">${VS.siblings(s).map(x => `<a class="opt-t" href="${u('product/' + x.s)}"${x.id === s.id ? ' aria-current="true"' : ''}><i style="--c:${VS.swatchBg(x.col[0])}"></i>${x.col[0]}</a>`).join('')}</div></div>` : ''}
    <form data-buy>${(s.a || []).map(opt).join('')}
      <div class="buy-row"><div class="qty"><button type="button" data-q="-1" aria-label="One less">−</button><input type="number" name="qty" value="1" min="1" max="99" inputmode="numeric" aria-label="Quantity"><button type="button" data-q="1" aria-label="One more">+</button></div>
      <button class="btn big grow">Add to cart</button><button type="button" class="btn big ghost wish-big" data-wish="${p.id}" aria-pressed="false" aria-label="Save to wishlist">${ic.heart}</button></div>
      <p class="form-err" role="alert" data-err></p></form>
    <ul class="ticks"><li>${tick}<span>In stock. Handled in 0 to 1 business days</span></li><li>${tick}<span><a href="${u('shipping-policy')}">Free shipping</a> with a tracking number</span></li><li>${tick}<span>${p.sale ? '<strong>Sale item: cannot be refunded.</strong> See the <a href="' + u('return-and-refund-policy') + '">return policy</a>' : '30 days to <a href="' + u('return-and-refund-policy') + '">return it</a> unused'}</span></li><li>${tick}<span>Pay by card or PayPal. No account needed</span></li></ul>
    ${p.c === 'bundles' ? '' : '<div class="set-box" data-set></div>'}
    <h2 class="spec-h">Details</h2>
    <dl class="spec">${facts.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}<div><dt>SKU</dt><dd>${e(p.sku || '')}</dd></div></dl>
    <p class="buy-links">Not sure it fits? <a href="${u('contact-us')}">Ask us</a> with your make, model and year.</p>
    ${mk ? `<p class="buy-links">More for <a href="${u('product-tag/' + mk)}">${e(mn)}</a></p>` : ''}
  </div>
</div>
<div class="buybar" data-buybar><p><span>${e(p.t)}</span><strong class="price" data-price>${VS.priceHtml(s)}</strong></p><button type="button" class="btn">${s.a ? 'Choose options' : 'Add to cart'}</button></div>
${set.length > 1 ? `<section class="match"><div class="wrap"><h2>Match it with the rest of the ${e(mn)} range</h2><ul>${set.map(x => `<li><a href="${u('product/' + x.s)}"><span class="slot-pic k-${x.k}"><img src="${VS.img(x.i)}" alt="" width="360" height="360" loading="lazy"></span><span>${VS.CATS[x.c].one}</span><span>${VS.money(x.p)}</span></a></li>`).join('')}</ul></div></section>` : ''}
${like.length && p.c !== 'bundles' ? `<section class="wrap like"><h2>More designs like this</h2><ul class="cards">${like.map(x => VS.card(x)).join('')}</ul></section>` : ''}`;
}

/* ---------- plain pages ---------- */
const doc = (h1, html, side = '') => `<div class="wrap doc">${crumbs([[h1, '']])}<h1>${e(h1)}</h1><div class="doc-grid"><div class="prose">${html}</div>${side}</div></div>`;
const polSide = cur => `<aside class="doc-side"><h2>Other policies</h2><ul>${[['shipping-policy', 'Shipping'], ['return-and-refund-policy', 'Returns and refunds'], ['refund-policy', 'Refund policy'], ['billing-terms-conditions', 'Billing terms'], ['terms-of-service-2', 'Terms of service'], ['privacy-policy', 'Privacy']].map(([s, t]) => `<li><a href="${u(s)}"${s === cur ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul><p>Need help? <a href="${u('contact-us')}">Contact us</a></p></aside>`;
const fld = (l, n, o = {}) => `<label class="field ${o.cls || ''}"><span>${l}${o.opt ? ' (optional)' : ''}</span>${o.area ? `<textarea name="${n}" rows="6"${o.opt ? '' : ' required'}></textarea>` : `<input name="${n}" type="${o.type || 'text'}"${o.ac ? ` autocomplete="${o.ac}"` : ''}${o.opt ? '' : ' required'}>`}</label>`;

const setFrom = c => { const seen = {}; return Math.round(c[1].reduce((t, k) => { const l = byCat(k).map(p => p.p).sort((a, b) => a - b); seen[k] = (seen[k] ?? -1) + 1; return t + l[seen[k]]; }, 0) * (100 - c[2]) / 100); };
function bundleDeals() {
  return `<div class="wrap list-head">${crumbs([['Bundles', '']])}<h1>Matching sets: 10 to 15% off</h1><p>Choose a set, then pick the exact item for each part. The discount shows in your cart.</p></div>
  <div class="wrap bundles">${[15, 10].map(d => `<section><h2>${d}% off</h2><ul class="b-${d}">${COMBOS.filter(c => c[2] === d).map(c => `<li><a href="${u(c[0])}"><span class="slot-pic k-b"><img src="${VS.img('b' + BUNDLE_IMG[c[1].join()], d === 15)}" alt="" width="360" height="360" loading="lazy"></span><span>${comboName(c[1])}</span><span class="b-from">from ${VS.money(setFrom(c))}</span></a></li>`).join('')}</ul></section>`).join('')}</div>`;
}
function bundlePage(c) {
  return `<div class="wrap list-head">${crumbs([['Bundles', 'bundle-deals'], [comboName(c[1]), '']])}<h1>${comboName(c[1])}, ${c[2]}% off</h1><p>We picked matching items to start with. Change any of them.</p></div>
  <div class="wrap builder" data-builder='${JSON.stringify({ name: comboName(c[1]), cats: c[1], off: c[2] })}'><ol class="b-slots" data-b-slots></ol><aside class="b-sum" data-b-sum></aside></div>
  <div class="wrap b-other"><h2>Other sets</h2><p>${COMBOS.filter(x => x !== c).map(x => `<a href="${u(x[0])}">${comboName(x[1])}</a>`).join('')}</p></div>`;
}
const POSTS = [
  { s: 'choose-a-valve-cap-finish', t: 'How to choose a valve cap finish', img: 'valve.webp', d: 'Badge, engraving, chrome or color: what is different, and what each one costs.', body: () => { const c = f => byCat('caps').filter(p => p.f === f); return `<p>All our valve caps come in sets of 5. You use 4 and keep 1 as a spare. They screw onto standard tire valve stems without tools. What changes is the finish and how the design is put on the cap.</p><h2>Black with a badge</h2><p>A matte black aluminum cap with a color badge set in the top. Choose this one if you want the logo in its own colors. There are ${c('black-badge').length} designs, from ${VS.money(from(c('black-badge')))}.</p><h2>Black, engraved</h2><p>The same style of cap, with the design cut into the top by laser. The design is one color. There are ${c('black-engraved').length} designs, from ${VS.money(from(c('black-engraved')))}.</p><h2>Ringed, engraved</h2><p>A straight metal cap with bright rings around the body. Most are black. A few come in grey, red or blue. There are ${c('ringed').length} designs, from ${VS.money(from(c('ringed')))}.</p><h2>Silver and chrome</h2><p>Silver caps have a ribbed body. Chrome caps are smooth and have a rubber O-ring inside. Silver starts at ${VS.money(from(c('silver')))} and chrome at ${VS.money(from(c('chrome')))}.</p><p><a class="btn" href="${catUrl('caps')}">Shop tire valve caps</a></p>`; } },
  { s: 'plate-frame-and-bolts', t: 'Plate frames and bolts: what is in the pack', img: 'plates.webp', d: 'What you get with a carbon fiber frame and with a pack of plate bolts.', body: () => `<p>A plate frame goes around the license plate. Plate bolts hold the plate on the car. They are sold separately, or together at 15% off.</p><h2>The frame</h2><p>Our frames are carbon fiber and have 4 mounting holes. They are made for US and Canadian plates. You can buy 1, or 2 if your car has a plate at both ends.</p><h2>The bolts</h2><p>Most packs have 4 bolts, in black or silver metal, with a badge on each head. The pack also has 3 sets of screws. Use the set that suits your car.</p><h2>Before you order</h2><p>Check the rules for plate frames where you live. Some places do not allow a frame to cover any part of the plate.</p><p><a class="btn" href="${u('bundle-license-plate-frame-bolts')}">Build a frame and bolts set</a></p>` }
];

export function pages(ctx) {
  X = ctx; VS = ctx.VS; const out = [];
  const add = (path, title, render, o = {}) => out.push({ path, title, render, ...o });
  const newest = l => l.slice().sort((a, b) => b.id - a.id);
  add('', 'Valve Stem Cap | Valve caps, keychains and plate frames for your make', home, { js: ['home'], cls: 'home', desc: 'Tire valve caps, keychains, plate frames, bolts and cabin accessories for 124 car, motorcycle and wheel brands. Free shipping.' });
  add('shop', 'Shop all car accessories', () => listing({ h1: 'Shop all car accessories', text: '', list: newest(items()), scope: {}, trail: [['Shop', '']], extra: partStrip(items(), DEF) }), { js: ['shop'] });
  for (const k in VS.CATS) add('product-category/' + VS.CATS[k].s, VS.CATS[k].n, () => listing({ h1: VS.CATS[k].n, text: CATTXT[k], list: newest(byCat(k)), scope: { c: k }, trail: [['Shop', 'shop'], [VS.CATS[k].n, '']], extra: new Set(byCat(k).map(p => p.f)).size > 1 ? finStrip(k, byCat(k)) : '', after: k === 'keys' ? keyTable() : '' }), { js: ['shop'], cat: k, desc: CATTXT[k] });
  const catBySlug = Object.fromEntries(Object.entries(VS.CATS).map(([k, c]) => [c.s, k]));
  for (const t of new Set([...Object.keys(X.tags), 'kia'])) {
    const m = X.makes.find(m => m.s === t), full = newest(X.products.filter(p => p.tags.includes(t)).map(p => X.slim.find(s => s.id === p.id)));
    if (m) {
      const l = X.slim.filter(p => p.m.includes(t));
      add('product-tag/' + t, m.n + ' accessories', () => listing({ h1: m.n + ' accessories', text: '', list: newest(l), scope: { m: t }, trail: [['Shop', 'shop'], [m.n, '']], extra: partStrip(l, t) }), { js: ['shop'], make: t });
    } else if (catBySlug[t]) { const k = catBySlug[t]; add('product-tag/' + t, VS.CATS[k].n, () => listing({ h1: VS.CATS[k].n, text: CATTXT[k], list: newest(byCat(k)), scope: { c: k }, trail: [['Shop', 'shop'], [VS.CATS[k].n, '']] }), { js: ['shop'], cat: k }); }
    else {
      const sc = t === 'new-arrival' ? { nw: 1 } : t === 'other-brands' ? { o: 1 } : t === 'car-brands' ? { cars: 1 } : t === 'mustang' ? { m: 'ford', q: 'mustang' } : t === 'misubishi' ? { m: 'mitsubishi' } : { m: t };
      const l = t === 'new-arrival' ? X.slim.filter(p => p.nw) : t === 'other-brands' ? X.slim.filter(p => p.o) : t === 'car-brands' ? items().filter(p => p.m.some(x => X.makes.find(m => m.s === x).g === 'car')) : t === 'mustang' ? X.slim.filter(p => /mustang/i.test(p.t)) : t === 'misubishi' ? X.slim.filter(p => p.m.includes('mitsubishi')) : full;
      const h = { 'new-arrival': 'New arrivals', 'other-brands': 'Flags, teams and characters', 'car-brands': 'Parts for car makes', kia: 'Kia accessories', misubishi: 'Mitsubishi accessories', mustang: 'Ford Mustang accessories' }[t] || X.tags[t];
      add('product-tag/' + t, h, () => t === 'kia' ? doc('Kia accessories', `<p>There are no single Kia products in the shop right now. You can choose Kia in our ready-made bundles, or ask us about a part.</p><p><a class="btn" href="${catUrl('bundles')}">See the bundles</a> <a class="btn ghost" href="${u('contact-us')}">Ask about Kia</a></p>`) : listing({ h1: h, text: '', list: newest(l), scope: sc, trail: [['Shop', 'shop'], [h, '']] }), { js: ['shop'] });
    }
  }
  for (const p of X.products) add('product/' + p.s, p.t, () => product(p), { js: ['product'], cat: p.c, desc: (X.info[p.f].d || p.t) });
  add('product/build-your-bundle', 'Build your bundle', bundleDeals);
  add('bundle-deals', 'Bundles', bundleDeals);
  for (const c of COMBOS) add(c[0], comboName(c[1]) + ' bundle', () => bundlePage(c), { js: ['bundle'] });
  const sale = saleList();
  add('sale', 'Sale', () => listing({ h1: 'Sale: ' + sale.length + ' parts below their regular price', text: 'Sale items cannot be refunded, so check the brand before you order.', list: sale, scope: { sale: 1 }, trail: [['Sale', '']], extra: partStrip(sale, null) }), { js: ['shop'], desc: 'Car accessories below their regular price, with free shipping.' });
  add('christmas-car-accessories-deals', 'Christmas car accessories deals', () => listing({ h1: 'Christmas car accessories deals', text: 'Everything here is priced below its regular price. Sale items cannot be refunded.', list: newest(sale), scope: { sale: 1 }, trail: [['Christmas deals', '']] }), { js: ['shop'] });
  add('cart', 'Cart', () => `<div class="wrap page">${crumbs([['Cart', '']])}<h1>Your cart</h1><div data-cart-page></div></div>`, { js: ['cart'] });
  add('checkout', 'Checkout', () => `<div class="wrap page">${crumbs([['Cart', 'cart'], ['Checkout', '']])}<h1>Checkout</h1><div class="co-grid" data-checkout><form novalidate>
    <fieldset><legend>Contact</legend>${fld('Email', 'email', { type: 'email', ac: 'email' })}${fld('Phone', 'phone', { type: 'tel', ac: 'tel', opt: 1 })}</fieldset>
    <fieldset><legend>Shipping address</legend><div class="two">${fld('First name', 'first', { ac: 'given-name' })}${fld('Last name', 'last', { ac: 'family-name' })}</div>
    <label class="field"><span>Country</span><select name="country" autocomplete="country-name"><option>United States</option><option>Canada</option><option>Australia</option><option>Hong Kong</option><option>Another country</option></select></label>
    ${fld('Street address', 'street', { ac: 'street-address' })}<div class="two">${fld('City', 'city', { ac: 'address-level2' })}${fld('State or region', 'state', { ac: 'address-level1', opt: 1 })}</div>${fld('ZIP or postal code', 'zip', { ac: 'postal-code', cls: 'short' })}</fieldset>
    <fieldset><legend>Payment</legend><div class="pay"><label><input type="radio" name="pay" value="Card" checked> Card: Visa, Mastercard, American Express or Cartes Bancaires</label><label><input type="radio" name="pay" value="PayPal"> PayPal</label></div><p class="note">This preview does not take payments. Nothing is charged.</p></fieldset>
    ${fld('Order note', 'note', { area: 1, opt: 1 })}<p class="form-err" role="alert" data-err></p><button class="btn big">Place order</button></form><aside class="co-sum" data-co-sum></aside></div></div>`, { js: ['cart'] });
  add('checkout/order-received', 'Order received', () => `<div class="wrap page"><div data-received></div></div>`, { js: ['cart'] });
  add('wishlist', 'Wishlist', () => `<div class="wrap page">${crumbs([['Wishlist', '']])}<h1>Your wishlist</h1><div data-wish-page></div></div>`, { js: ['cart'] });
  const ACC = [['home', 'my-account-2', 'Overview', ic.home], ['orders', 'my-account-2/orders', 'Orders', ic.box], ['edit-address', 'my-account-2/edit-address', 'Address', ic.pin], ['edit-account', 'my-account-2/edit-account', 'Details', ic.gear]];
  for (const [k, path, t] of ACC) add(path, k === 'home' ? 'My account' : t, () => `<div class="wrap page" data-account="${k}">${crumbs([['My account', k === 'home' ? '' : 'my-account-2'], ...(k === 'home' ? [] : [[t, '']])])}
  <div data-guest><h1>Sign in or create an account</h1><div class="acct"><form data-signin><h2>Sign in</h2>${fld('Email', 'email', { type: 'email', ac: 'email' })}${fld('Password', 'p', { type: 'password', ac: 'current-password' })}<button class="btn big">Sign in</button><p class="form-msg" role="status"></p><p class="note">Preview only: any email and password work. Please do not use your real password.</p></form>
  <form data-signin><h2>New here?</h2><ul class="ticks"><li>${tick}<span>See your orders in one place</span></li><li>${tick}<span>Save your address for next time</span></li><li>${tick}<span>Keep a wishlist</span></li></ul>${fld('Email', 'email', { type: 'email', ac: 'email' })}<button class="btn big ghost">Create account</button><p class="form-msg" role="status"></p></form></div>
  <p class="acc-track">Ordered without an account? <a href="${u('order-tracking')}">Track your order</a></p></div>
  <div class="acc" data-member hidden><aside class="acc-side"><p class="acc-who"><span>Signed in as</span><strong data-user></strong></p><nav class="acc-nav" aria-label="My account"><ul>${ACC.map(([c, pp, n, i]) => `<li><a href="${u(pp)}"${c === k ? ' aria-current="page"' : ''}>${i}<span>${n}</span></a></li>`).join('')}<li><a href="${u('wishlist')}">${ic.heart}<span>Wishlist</span></a></li><li><button type="button" data-signout>${ic.out}<span>Sign out</span></button></li></ul></nav></aside><div class="acc-main" data-acc-main></div></div></div>`, { js: ['account'] });
  add('order-tracking', 'Track an order', () => `<div class="wrap page">${crumbs([['Track an order', '']])}<h1>Track an order</h1><div class="track"><form data-demo="Order tracking is not connected in this preview."><p>Enter the order ID from your receipt and the email you used at checkout.</p>${fld('Order ID', 'orderid')}${fld('Billing email', 'order_email', { type: 'email', ac: 'email' })}<button class="btn">Track order</button><p class="form-msg" role="status"></p></form><div class="prose"><h2>Tracking number not working?</h2><p>It usually takes 3 to 5 working days before a new tracking number shows an update. If you did not get a shipping email, <a href="${u('contact-us')}">contact us</a>.</p></div></div></div>`);
  add('contact-us', 'Contact us', () => `<div class="wrap page">${crumbs([['Contact us', '']])}<h1>Contact us</h1><div class="contact"><form data-demo="Thanks. The form is not connected in this preview, so nothing was sent.">${fld('Your name', 'name', { ac: 'name' })}${fld('Your email', 'email', { type: 'email', ac: 'email' })}${fld('Subject', 'subject')}${fld('Your message', 'message', { area: 1, opt: 1 })}<button class="btn big">Send message</button><p class="form-msg" role="status"></p></form><div class="contact-side"><h2>Email and phone</h2><p><a href="mailto:${MAIL}">${MAIL}</a><br><a href="tel:+12139240944">${PHONE}</a></p><p>Email is the quickest way. We usually reply within 24 hours on business days.</p><h2>Address</h2><p>${ADDR}</p><h2>Asking about fit?</h2><p>Tell us the make, model and year. For badges, measure the old one first.</p><img src="${pic('bolts.webp')}" width="750" height="800" alt="Porsche plate bolts with the 3 sets of screws that come in the pack" loading="lazy"></div></div></div>`);
  add('about-us', 'About us', () => { const a = items(); return `<div class="wrap page about">${crumbs([['About us', '']])}<h1>We sell small parts that finish a car</h1><div class="about-top"><div class="prose"><p>Valve Stem Cap is an online shop for car accessories. We started with a love of cars and a simple idea: the small parts matter too.</p><p>Today the shop has ${U(a).length} designs. The biggest groups are tire valve caps (${U(byCat('caps')).length}) and keychains (${U(byCat('keys')).length}). We also sell carbon fiber plate frames, plate bolts, sunglasses holders, LED ashtrays, headrest hangers and air fresheners.</p><p>Most parts are made to match a make, so your caps, keychain and plate frame can go together. We want ordering to be quick: find your make, choose the parts, and we ship them free.</p><p><a class="btn" href="${u('shop')}">Shop all parts</a></p></div><img src="${pic('valve.webp')}" width="800" height="800" alt="Grey metal valve cap screwed onto a wheel"></div><h2>What we sell</h2><table class="about-t"><thead><tr><th scope="col">Part</th><th scope="col" class="num">Designs</th><th scope="col" class="num">From</th></tr></thead><tbody>${Object.keys(VS.CATS).filter(k => k !== 'bundles').map(k => `<tr><th scope="row"><a href="${catUrl(k)}">${VS.CATS[k].n}</a></th><td class="num">${U(byCat(k)).length}</td><td class="num">${VS.money(from(byCat(k)))}</td></tr>`).join('')}</tbody></table></div>`; });
  add('faqs', 'Questions and answers', () => doc('Questions and answers', [
    ['What currency are your prices in?', '<p>All prices are in US dollars.</p>'], ['Do you ship outside the US?', '<p>Yes. Shipping is free worldwide and there is no minimum order.</p>'],
    ['How long does delivery take?', '<table><tr><th scope="col">Going to</th><th scope="col">Working days</th></tr><tr><td>USA</td><td>8 to 12</td></tr><tr><td>Canada</td><td>15 to 18</td></tr><tr><td>Australia</td><td>7 to 12</td></tr><tr><td>Europe</td><td>12 to 15, depending on the country</td></tr><tr><td>Asia</td><td>3 to 5</td></tr></table><p>These times are estimates.</p>'],
    ['Why is my tracking number not working?', '<p>It usually takes 3 to 5 working days before you can see an update.</p>'], ['How can I pay?', '<p>We accept Visa, Mastercard, American Express and Cartes Bancaires. We also accept international money orders. Contact us first if you want to pay that way.</p>'],
    ['Can I buy in bulk?', `<p>Yes. <a href="${u('contact-us')}">Contact us</a> if you are looking for a supplier.</p>`], ['Can I return something?', `<p>You have 30 days. The item must be new and in its original packaging. You pay for the return shipping. Sale items cannot be refunded. Read the <a href="${u('return-and-refund-policy')}">return policy</a>.</p>`],
    ['Can I call you?', `<p>We help mainly by email. Write to <a href="mailto:${MAIL}">${MAIL}</a> and we usually reply within 24 hours.</p>`]].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary>${a}</details>`).join(''), polSide('')));
  const POL = [['shipping-policy', 'Shipping policy'], ['return-and-refund-policy', 'Return and refund policy'], ['refund-policy', 'Refund policy'], ['terms-of-service-2', 'Terms of service'], ['privacy-policy', 'Privacy policy'], ['billing-terms-conditions', 'Billing terms and conditions']];
  for (const [s, t] of POL) add(s, t, () => doc(t, X.policies[s].replace(/href="https:\/\/valvestemcap\.com\/([^"]*?)\/?"/g, (m, p) => `href="${u(p)}"`), polSide(s)));
  add('blog', 'Blog', () => `<div class="wrap page">${crumbs([['Blog', '']])}<h1>Blog</h1><div class="posts">${POSTS.map(p => `<article><a href="${u('blog/' + p.s)}"><img src="${pic(p.img)}" alt="" width="800" height="600"></a><h2><a href="${u('blog/' + p.s)}">${p.t}</a></h2><p>${p.d}</p></article>`).join('')}</div></div>`);
  // Both posts are sample drafts. The live blog is empty, so the owner must approve them.
  for (const p of POSTS) add('blog/' + p.s, p.t, () => `<div class="wrap page post">${crumbs([['Blog', 'blog'], [p.t, '']])}<h1>${p.t}</h1><img src="${pic(p.img)}" alt="" width="800" height="600"><div class="prose">${p.body()}</div></div>`);
  add('404', 'Page not found', () => `<div class="wrap page"><h1>We can't find that page</h1><p>Search for a part, or start from the shop.</p><p><a class="btn" href="${u('shop')}">Shop all parts</a></p></div>`);
  return out;
}

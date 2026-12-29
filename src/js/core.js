/* Shared by the page builder (Node) and the browser: labels, prices, links and the product card. */
var VS = (function () {
  var CATS = {
    caps: { s: 'tire-valve-caps', n: 'Tire valve caps', nav: 'Valve caps', one: 'Valve caps' },
    keys: { s: 'keychains', n: 'Keychains', one: 'Keychain', nav: 'Keychains' },
    frames: { s: 'license-plate-frames', n: 'License plate frames', nav: 'Plate frames', one: 'Plate frame' },
    bolts: { s: 'license-plate-bolts', n: 'License plate bolts', nav: 'Plate bolts', one: 'Plate bolts' },
    clips: { s: 'sunglasses-clip-holder', n: 'Sunglasses clip holders', nav: 'Sunglasses holders', one: 'Sunglasses holder' },
    ashtrays: { s: 'led-ashtray', n: 'LED ashtrays', nav: 'Ashtrays', one: 'LED ashtray' },
    hangers: { s: 'headrest-hanger', n: 'Headrest hangers', nav: 'Headrest hangers', one: 'Headrest hanger' },
    fresh: { s: 'car-air-freshener', n: 'Car air fresheners', nav: 'Air fresheners', one: 'Air freshener' },
    badges: { s: 'badges', n: 'Badges', nav: 'Badges', one: 'Badges' },
    belt: { s: 'seat-belt-pad', n: 'Seat belt pads', nav: 'Seat belt pads', one: 'Seat belt pads' },
    stickers: { s: 'stickers', n: 'Stickers', nav: 'Stickers', one: 'Stickers' },
    bundles: { s: 'bundles', n: 'Bundles', nav: 'Bundles', one: 'Bundle' }
  };
  var RANGE = ['caps', 'keys', 'frames', 'bolts', 'clips', 'fresh', 'ashtrays', 'hangers'];
  var FIN = {
    'black-badge': 'Black with badge', 'black-engraved': 'Black, engraved', ringed: 'Ringed, engraved', silver: 'Silver metal', chrome: 'Chrome', 'neo-chrome': 'Neo chrome', 'grey-metal': 'Grey metal', skull: 'Skull shape',
    carbon: 'Carbon fiber and leather', 'carbon-metal': 'Carbon, metal and leather', braided: 'Braided leather', 'chrome-leather': 'Chrome and leather', metal: 'All metal', cover: 'Key and card covers',
    frame: 'Carbon fiber', 'bolts-black': 'Black metal', 'bolts-silver': 'Silver metal', 'bolts-color': 'Orange metal',
    'clip-chrome': 'Chrome alloy', 'clip-metal': 'Metal', 'clip-plastic': 'Plastic', 'ashtray-alu': 'Aluminum', 'ashtray-abs': 'ABS and metal',
    hanger: 'Hook', freshener: 'Vent clip', refill: 'Refill packs', emblem: 'Emblem set', belt: 'PU leather', sticker: 'Vinyl', bundle: 'Bundle'
  };
  /* which finish stands for each type when we show one item per type */
  var PREF = ['black-badge', 'black-engraved', 'chrome', 'carbon-metal', 'carbon', 'clip-plastic', 'clip-chrome', 'clip-metal', 'ashtray-alu', 'ashtray-abs', 'bolts-black', 'bolts-silver'];
  var HEX = { Black: '#1b1e22', Silver: '#c3c9ce', Chrome: 'linear-gradient(135deg,#f7f9fa 0 40%,#97a1a9 40% 62%,#e2e7ea 62%)', Grey: '#747d85', Red: '#c9202b', Blue: '#2658b8', Orange: '#e8662c', White: '#ffffff', Brown: '#7a5338', Gold: '#caa24a', 'Neo chrome': 'linear-gradient(135deg,#7a4fc0,#2ea39a 50%,#e0a83a)' };
  var root = '', ver = '';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function money(c) { return '$' + (c / 100).toFixed(2); }
  function url(p, q) { return root + (p ? p + '/' : '') + 'index.html' + (q || ''); }
  function img(id, big) { return root + 'assets/img/' + (big ? 'p' : 't') + '/' + id + '.webp' + (ver ? '?v=' + ver : ''); }
  function priceHtml(p) {
    if (p.hi > p.p) return '<span class="now">From ' + money(p.p) + '</span>' + (p.r > p.p ? ' <s><span class="vh">Old price </span>' + money(p.r) + '</s>' : '');
    if (p.r > p.p) return '<span class="now">' + money(p.p) + '</span> <s><span class="vh">Old price </span>' + money(p.r) + '</s>';
    return '<span class="now">' + money(p.p) + '</span>';
  }
  function colorOf(name) { return { 'Milky White': 'White', 'Dark Grey': 'Grey', 'Light Silver': 'Silver', 'Burgundy Red': 'Red', 'Dark Brown': 'Brown', 'Light Brown': 'Brown' }[name] || name; }
  function swatchBg(name) { return { 'Burgundy Red': '#6d1f29', 'Dark Brown': '#4c3226', 'Light Brown': '#b07a4c', 'Milky White': '#f3f0ea', 'Dark Grey': '#4d545a' }[name] || HEX[colorOf(name)] || '#999'; }
  function variantColors(p) {
    var ai = -1, seen = {}, out = [];
    (p.a || []).forEach(function (a, i) { if (a.n === 'Color') ai = i; });
    if (ai < 0) return out;
    p.v.forEach(function (v) { if (!seen[v[0][ai]]) { seen[v[0][ai]] = 1; out.push({ n: v[0][ai], i: v[3], k: v[4] }); } });
    return out;
  }
  function flag(p) { return p.r > p.p ? '<span class="flag save">Save ' + money(p.r - p.p) + '</span>' : p.pop && p.pop <= 20 ? '<span class="flag">Best seller</span>' : ''; }
  function card(p, opt) {
    opt = opt || {};
    var cols = variantColors(p), href = url('product/' + p.s);
    var sw = cols.length > 1 ? '<div class="card-colors" role="group" aria-label="Colors">' + cols.map(function (c) {
      return '<button type="button" class="sw" style="--c:' + swatchBg(c.n) + '" data-img="' + c.i + '" data-k="' + c.k + '" aria-label="Show ' + esc(c.n) + '" title="' + esc(c.n) + '"></button>';
    }).join('') + '</div>' : '';
    return '<li class="card" data-id="' + p.id + '">' +
      '<a class="tile k-' + p.k + '" href="' + href + '" tabindex="-1" aria-hidden="true"><img src="' + img(p.i) + '" alt="" width="360" height="360" loading="lazy"></a>' + flag(p) +
      '<button type="button" class="wish" data-wish="' + p.id + '" aria-pressed="false" aria-label="Save ' + esc(p.t) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.500 15.400 12 20 12 20z"/></svg></button>' +
      '<h3><a href="' + href + '">' + esc(p.t) + '</a></h3>' + sw +
      '<div class="card-foot"><p class="price">' + priceHtml(p) + '</p>' +
      (p.v && p.v.length ? '<a class="btn small dark" href="' + href + '" aria-label="Choose options for ' + esc(p.t) + '">Choose options</a>' : '<button type="button" class="btn small dark" data-add="' + p.id + '" aria-label="Add ' + esc(p.t) + ' to cart">Add to cart</button>') +
      '</div></li>';
  }
  function pick(list, make, cat) {
    var best = null, score = 99;
    list.forEach(function (p) {
      if (p.c !== cat || (make && p.m.indexOf(make) < 0)) return;
      var s = PREF.indexOf(p.f); s = s < 0 ? 50 : s; if (p.k === 'x') s += 40; if (!p.exact) s += .5; if (p.pop) s = -40 + p.pop;
      if (s < score) { score = s; best = p; }
    });
    return best;
  }
  /* the best set for one item: same rules as the shop's bundle builder */
  var PAIR = { caps: [['frames', 15], ['keys', 10]], keys: [['frames', 15], ['caps', 10]], frames: [['caps', 15]], bolts: [['frames', 15]] };
  function partner(list, p) {
    if (p.c === 'clips' || p.c === 'ashtrays' || p.c === 'fresh') return p.f === 'refill' ? null : { p: p, off: 10, same: true };
    var r = PAIR[p.c], i, q; if (!r || !p.m[0]) return null;
    for (i = 0; i < r.length; i++) { q = pick(list, p.m[0], r[i][0]); if (q) return { p: q, off: r[i][1] }; }
    return null;
  }
  return { flag: flag, partner: partner, CATS: CATS, RANGE: RANGE, FIN: FIN, HEX: HEX, esc: esc, money: money, url: url, img: img, priceHtml: priceHtml, colorOf: colorOf, swatchBg: swatchBg, variantColors: variantColors, card: card, pick: pick, setRoot: function (r, v) { root = r; if (v) ver = v; } };
})();
if (typeof module !== 'undefined') module.exports = VS;

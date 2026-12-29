// Builds the whole preview into ./site from ./src.   Run:  node build.mjs
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
import * as T from './src/site/templates.mjs';
const require = createRequire(import.meta.url);
const VS = require('./src/js/core.js');
const J = f => JSON.parse(fs.readFileSync(`src/data/${f}.json`, 'utf8'));
const OUT = 'site';
const products = J('products'), { makes, tags } = J('makes'), info = J('info'), policies = J('policies'), popular = J('popular');

// small records for the browser (cards, search, filters, cart)
const slim = products.map(p => ({
  id: p.id, s: p.s, t: p.t, c: p.c, m: p.m, f: p.f, col: p.col, p: p.p, hi: p.hi, r: p.r, i: p.card, k: p.k,
  ...(p.other ? { o: 1 } : {}), ...(popular.includes(p.id) ? { pop: popular.indexOf(p.id) + 1 } : {}), ...(p.sale ? { sale: 1 } : {}), ...(p.new ? { nw: 1 } : {}), sku: p.sku,
  ...(p.m.some(m => (makes.find(x => x.s === m) || {}).n === p.fit) ? { exact: 1 } : {}),
  ...(p.attrs.length ? { a: p.attrs, v: p.vars.map(v => [p.attrs.map(a => v.a[a.n]), v.p, v.r, v.i || p.card, p.c === 'bundles' ? 'b' : p.vk[v.i] || 'x', v.id]) } : {})
}));
for (const p of slim) if (p.c === "bundles" && p.v) for (const v of p.v) v[3] = p.i;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + '/assets/js', { recursive: true });
fs.cpSync('src/img', OUT + '/assets/img', { recursive: true });
fs.cpSync('src/fonts', OUT + '/assets/fonts', { recursive: true });
fs.cpSync('src/photos', OUT + '/assets/photos', { recursive: true });
fs.copyFileSync('src/css/site.css', OUT + '/assets/site.css');
for (const f of ['core', 'app', 'home', 'shop', 'product', 'cart', 'bundle', 'account']) fs.copyFileSync(`src/js/${f}.js`, `${OUT}/assets/js/${f}.js`);
fs.writeFileSync(OUT + '/assets/js/data.js', 'var PRODUCTS=' + JSON.stringify(slim) + ';\nvar MAKES=' + JSON.stringify(makes.map(m => ({ s: m.s, n: m.n, g: m.g, k: m.count }))) + ';\n');

let n = 0;
const ctx = { VS, products, slim, makes, tags, info, policies };
for (const pg of T.pages(ctx)) {
  const depth = pg.path ? pg.path.split('/').length : 0;
  VS.setRoot('../'.repeat(depth) || './');
  const body = pg.render();
  const html = T.layout(ctx, pg, body, '../'.repeat(depth) || './');
  const dir = path.join(OUT, pg.path); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html); n++;
}
console.log(n, 'pages');

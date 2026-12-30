// Builds the whole preview into ./site from ./src.   Run:  node build.mjs
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { createRequire } from 'module';
import * as T from './src/site/templates.mjs';
const require = createRequire(import.meta.url);
const VS = require('./src/js/core.js');
const J = f => JSON.parse(fs.readFileSync(`src/data/${f}.json`, 'utf8'));
const OUT = 'site';
const every = J('products'), products = every.filter(p => p.c !== 'bundles'), gone = every.filter(p => p.c === 'bundles').map(p => 'product/' + p.s);
const { makes, tags } = J('makes'), info = J('info'), policies = J('policies'), popular = J('popular');

// small records for the browser (cards, search, filters, cart)
const slim = products.map(p => ({
  id: p.id, s: p.s, t: p.t, c: p.c, m: p.m, f: p.f, col: p.col, p: p.p, hi: p.hi, r: p.r, i: p.card, k: p.k,
  ...(p.other ? { o: 1 } : {}), ...(popular.includes(p.id) ? { pop: popular.indexOf(p.id) + 1 } : {}), ...(p.sale ? { sale: 1 } : {}), ...(p.new ? { nw: 1 } : {}), sku: p.sku,
  ...(p.m.some(m => (makes.find(x => x.s === m) || {}).n === p.fit) ? { exact: 1 } : {}),
  ...(p.attrs.length ? { a: p.attrs, v: p.vars.map(v => [p.attrs.map(a => v.a[a.n]), v.p, v.r, v.i || p.card, p.vk[v.i] || 'x', v.id]) } : {})
}));
// the same part sold as separate products per color: give them 1 group, so lists show 1 card with a color choice
const CW = /\b(black|red|silver|orange)\b/gi, groups = {};
for (const p of slim) if (!p.a && (p.c === 'keys' || p.c === 'bolts') && p.col.length === 1) { const k = p.c + '|' + p.f.replace(/-(black|silver|color)$/, '') + '|' + p.t.toLowerCase().replace(CW, '').replace(/\s+/g, ' ').trim(); (groups[k] = groups[k] || []).push(p); }
for (const l of Object.values(groups)) if (l.length > 1 && new Set(l.map(p => p.col[0])).size === l.length) for (const p of l) p.g = l[0].id;
VS.index(slim);
for (const m of makes) m.count = VS.uniq(slim.filter(p => p.m.includes(m.s))).length;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT + '/assets/js', { recursive: true });
fs.cpSync('src/img', OUT + '/assets/img', { recursive: true });
fs.cpSync('src/fonts', OUT + '/assets/fonts', { recursive: true });
fs.cpSync('src/photos', OUT + '/assets/photos', { recursive: true });
fs.copyFileSync('src/css/site.css', OUT + '/assets/site.css');
for (const f of ['core', 'app', 'deals', 'home', 'shop', 'product', 'cart', 'account']) fs.copyFileSync(`src/js/${f}.js`, `${OUT}/assets/js/${f}.js`);
fs.writeFileSync(OUT + '/assets/js/data.js', 'var PRODUCTS=' + JSON.stringify(slim) + ';\nvar MAKES=' + JSON.stringify(makes.map(m => ({ s: m.s, n: m.n, g: m.g, k: m.count }))) + ';\n');

// version query strings (?v=...): made from the file contents, so they change only when a file changes
const hash = fsList => { const h = crypto.createHash('md5'); for (const f of fsList) h.update(f).update(fs.readFileSync(f)); return h.digest('hex').slice(0, 8); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).flatMap(f => f.name === '.DS_Store' ? [] : f.isDirectory() ? walk(`${d}/${f.name}`) : [`${d}/${f.name}`]);
const ver = hash([OUT + '/assets/site.css', ...walk(OUT + '/assets/js')]), imgVer = hash([...walk('src/img'), ...walk('src/photos')]);
let n = 0;
const ctx = { ver, imgVer, VS, products, slim, makes, tags, info, policies, gone };
for (const pg of T.pages(ctx)) {
  if (pg.redirect) { const up = '../'.repeat(pg.path.split('/').length), to = up + pg.redirect + '/index.html'; fs.mkdirSync(path.join(OUT, pg.path), { recursive: true }); fs.writeFileSync(path.join(OUT, pg.path, 'index.html'), `<!DOCTYPE html><html lang="en-US"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"><title>Moved</title><h1>This page has moved</h1><p><a href="${to}">Go to the shop</a></p></html>`); n++; continue; }
  const depth = pg.path ? pg.path.split('/').length : 0;
  VS.setRoot('../'.repeat(depth) || './', imgVer);
  const body = pg.render();
  const html = T.layout(ctx, pg, body, '../'.repeat(depth) || './');
  const dir = path.join(OUT, pg.path); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html); n++;
}
console.log(n, 'pages');

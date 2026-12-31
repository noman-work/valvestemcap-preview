# Plan for the WordPress and WooCommerce theme

Full feature list: `FEATURES.md`.

Not built yet. Page addresses already match the live site, so nothing needs a redirect. New addresses: `/sale/` and the 2 sample blog posts.

| Preview | WooCommerce |
|---|---|
| `layout()` in `src/site/templates.mjs` | `header.php`, `footer.php` |
| `home()` | `front-page.php`, 1 template part per section |
| `listing()` | `archive-product.php`, `taxonomy-product_cat.php`, `taxonomy-product_tag.php` |
| `VS.card()` in `src/js/core.js` | `woocommerce/content-product.php` |
| `product()` | `woocommerce/single-product/*` |
| `src/js/cart.js` | WooCommerce cart, checkout and wishlist templates (style only) |
| `src/js/account.js` | `woocommerce/myaccount/*` (same endpoints) |
| `VS.deals()` in `src/js/core.js`, `src/js/deals.js` | "Buy together and save" on the product page, in the side cart and on the cart page. Needs a discount rule in WooCommerce, applied on the server |
| `GONE` in `src/site/templates.mjs` | Bundle pages are dropped. Send their old addresses to the shop with 301 redirects |
| `src/css/site.css` | Theme stylesheet |

## Data to set up
- **Make**: a product attribute or brand taxonomy (`pa_make`). Today it is mixed into tags with "Car brands" and "New Arrival". Keep the `/product-tag/` addresses.
- **Finish**: a new attribute (`pa_finish`). The rules that worked it out from the names are in `tools/build_data.py`.
- **Color**: exists on some products. Fill in the rest.
- **Specs**: text per finish is in `src/data/info.json`. Store once per finish, not on 974 products.
- **Best sellers**: sort by WooCommerce `total_sales`, not a fixed list.
- **Your make**: save in a cookie so the server can sort by it.

## Order of work
1. Fix the product data (see the owner's question list).
2. Theme shell, tokens, header, footer.
3. Shop, category, make and product templates.
4. Home page with the make and part picker.
5. Cart, checkout, account, "Buy 2" offer. Test real payments in test mode.
6. Policies after the owner confirms them.

Theme header: use Abdullah Al Noman's author details from the global instructions.

## Product names, cart deals and logo

- **Names:** import `docs/new-product-names.csv` (matched by ID). Change only the name. Keep the slug, SKU and ID, so page addresses and the product feed IDs stay the same. The longer search words ("tire valve caps", "license plate bolts") go in the SEO title, see `seoName` in `src/site/templates.mjs`.
- **Deals:** 1 box for the product page, the side cart and the cart page (`src/js/deals.js`). On the cart page a deal swaps out items that are already in the cart, so nobody pays twice. The server must work out the discount again; never trust the price sent by the browser.
- **Logo:** `src/photos/logo.svg`, `logo-white.svg` and `icon.svg`, drawn by `tools/build_logo.py`.

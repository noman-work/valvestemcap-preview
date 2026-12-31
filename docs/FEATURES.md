# Valve Stem Cap: feature list for the WordPress build

Reference for the developer or AI agent that turns this HTML preview into a WordPress and WooCommerce theme.
Live preview: https://noman-work.github.io/valvestemcap-preview/

## 1. Read this first

- The HTML preview is the reference. Match its layout, text, colors and behavior.
- 1,166 pages: 962 products, 11 categories, brand and tag pages, shop, sale, cart, checkout, account, blog, info pages, and redirects for old bundle pages.
- Plain HTML, CSS and JavaScript. No framework and no outside libraries.
- **Page addresses match the live shop. Do not change any slug.** New addresses: `/sale/` and 2 blog posts.
- Every preview page has `noindex, nofollow`. **Remove it on the real site.**
- Do not invent reviews, stock counts, countdowns, discounts, materials or delivery times.
- Build on a private copy of the shop. Go live only after the owner approves.

### Only simulated in the preview (WooCommerce must do the real work)

| Part | In the preview | On the real site |
|---|---|---|
| Cart, wishlist, chosen brand | Saved in the browser (`localStorage`, key `vsc-preview`) | WooCommerce cart session, wishlist, cookie for the brand |
| Checkout and payment | No payment is taken | WooCommerce checkout with the real gateway |
| Sign in and account | Any email and password work | WooCommerce accounts |
| Order tracking, contact form | Not connected, nothing is sent | Working forms |
| Deal discounts | Worked out in the browser | **Worked out again on the server** |
| Search and filters | Run on a product list in the browser | Server or AJAX query |

## 2. Header, menu and footer (every page)

- Top line: "Free shipping on every order" and a link with the number of parts on sale.
- Logo (SVG), search, Brands button, account, wishlist with count, cart with count.
- Main menu: 8 part types, Sale (red), Shop all. The current page is underlined.
- **Search:** suggestions from 2 letters: up to 2 matching brands, up to 6 products with photo and price, and "See all results". Knows other words (VW, Chevy, Benz, Beemer, tyre, keyring). Works with arrow keys and Escape.
- **Brands panel:** slides in from the right. Search box, the 8 biggest brands first, then cars, motorcycles, and wheels and tuners, with part counts. On a list it filters that list; elsewhere it opens the brand page. The choice is remembered.
- **Phone menu:** slides in from the left. Brand choice, Sale, Shop all, account links, parts with photo and lowest price, help links.
- Phones keep the header row on 1 line. The account link is in the menu there.
- Panels slide in and out and can be swiped away. Escape and a click outside also close them.
- Footer: white logo, contact details, shop, help and policy links, accepted cards.

## 3. Home page

1. Brand and part finder. The red button shows the live number of results, for example "Show 9 BMW keychains". If there are none, it says so and links to all parts of that brand. Beside it: 3 real photos.
2. 4 facts: free shipping, handled in 0 to 1 business days, 30-day returns, card or PayPal.
3. Shop by part: 8 photo tiles. After a brand is chosen, photos, counts and links change to that brand.
4. Shop by brand: brand search, 18 biggest car brands, "Show all 124 brands".
5. Best sellers: 10 cards, no more than 2 per brand. The order comes from the shop's own sales order.
6. See them up close: 4 photos of parts in use.
7. On sale now: a row of 10 sale cards.
8. Questions and answers, and "Ask the shop".

## 4. Shop, category, brand and sale pages

- Category pages: dark header with name, short text and photo.
- Picture tiles above the list: part types on shop, brand and sale pages; styles (finishes) on category pages. Press once to filter, again to undo.
- **Filters:** Brand, Color, Price, Style, On sale, and part type through the tiles. Each choice shows its count.
- Brand filter: 8 biggest first, search box, "Show all brands".
- Price groups: under $25, $25 to $29.99, $30 to $39.99, $40 and over.
- Computer: filters on the left. Phone: a bar with Brand, Color, Price and Style that opens a full panel with "Show N products".
- Active filters show as buttons that can be removed one by one, plus "Clear filters".
- Filters, search and sort are kept in the page link, so a list can be shared or reloaded.
- Sort: best selling (or "Your brand first" when a brand is chosen), newest, price up, price down, name.
- 24 products at a time, then "Show more". No results: clear message with next steps.
- Keychain category: table that compares material, size, colors, designs and price.

## 5. Product card

- Photo on white with a thin border, heart (wishlist), short name, price, old price, "Save $X" or "Best seller", Add to cart.
- **Color or amount can be chosen on the card.** Photo, price and link change, and the choice carries over to the product page.
- **The same part in another color is 1 card**, even where the shop has 2 products (key `g` in the data). This makes 793 cards from 962 products. Counts are counts of cards.
- Products with more than 1 kind of option show "Choose options".

## 6. Product page

- Photo gallery with small photos. The photo and price follow the chosen option.
- Name, price, old price, "You save", Best seller label, short description.
- Options: color circles, buttons for amount and style, brand list. A clear message appears if a choice is missing.
- Links between 2 products that are the same part in another color.
- Quantity, Add to cart (red), wishlist.
- Stock and handling, free shipping, returns and payment facts next to the button. Sale items say they cannot be refunded.
- **Deals box** (section 7).
- Details table: design, size, material, what is in the pack, SKU. Text per finish is in `src/data/info.json`.
- "Match it with the rest of the (brand) range" and "More designs like this".
- Phone: a buy bar stays at the bottom after the main button scrolls away.

## 7. Deals: "Buy together and save" (most important feature)

The same box is in **3 places: the product page, the side cart and the cart page.** The owner asked for this. Code: `src/js/deals.js`, rules: `DEALS` in `src/js/core.js`.

**Discount: 15% on the whole deal if it has a plate frame, otherwise 10%.** These are the shop's own old bundle rules.

| Product | Deals |
|---|---|
| Valve caps | 2 sets; + keychain; + plate frame; + frame + keychain; + frame + plate bolts |
| Keychain | 2 keychains; + valve caps; + plate frame; + frame + valve caps; + frame + plate bolts |
| Plate frame | + valve caps; + keychain; + plate bolts; + caps + keychain; + caps + bolts; + keychain + bolts |
| Plate bolts | + plate frame; + frame + valve caps; + frame + keychain |
| Sunglasses holder, LED ashtray, air freshener | 2 of them |
| Headrest hanger, badges, seat belt pads, stickers, refills | No deal |

- Matching parts are the same brand as the product. A deal is hidden if that brand has no such part.
- Each deal shows photos, name, percent, money saved, new price and old price.
- **"Choose another brand" / "Change"** opens a panel to swap the other items, for example 1 BMW set and 1 Audi set. It has a brand filter and "Show more". The price updates.
- Color or number of frames of the added item can be chosen where it has options.

In the side cart and cart page:

- The button is inside the chosen deal, so it is always near the choice.
- **Items already in the cart count toward the deal. Nobody pays for them twice.** Taking a deal swaps those items for the deal.
- If matching single items are already in the cart, the box starts on that deal with those items.
- If everything for a deal is already in the cart, the button says "Take 10% off" and a note shows the saving.
- If a deal is in the cart, it says "This deal is in your cart". Another deal can be chosen: "Change to this deal".
- With several products in the cart, "Deals for" chooses which one.
- After a deal is taken, a message shows the saving and an Undo button.

Server rules: store the items of a deal as a linked group in the cart. Check that they fit the deal, and work out the discount from live product prices. Never trust a price from the browser. If 1 item is removed, the discount for that group must end. Keep each item's own ID and SKU in the order, so stock stays right.

## 8. Cart, checkout and after

- **Side cart:** opens after Add to cart. Items with quantity and remove, all deals, and a bottom bar that always shows total, View cart and Check out.
- **Cart page:** items, deals, and a summary with items, discount, shipping and total.
- Deal lines show a photo of every item, the deal name, the percent and the old price.
- Remove has Undo.
- **Checkout:** 1 page. Guest checkout, contact, address, card or PayPal, order note, order summary. Errors name the field that needs fixing.
- Order received page, wishlist page, order tracking page.
- **My account:** overview (your brand, last order, wishlist, picked parts), orders, address, details, sign out. Side menu on a computer, icon tiles on a phone.

## 9. Other pages

- About, contact, questions and answers, 6 policy pages, 404 page.
- Blog with 2 sample posts. **The owner must approve them before they go live.**
- 13 old bundle pages, the bundle category and the bundle products send people to the shop. Use 301 redirects on the real site.

## 10. Product names and SEO

- All 962 names are shorter: 56 letters on average before, 34 now. Example: "Aluminium Tire Valve Caps Fit For Toyota GR Models" is now "Black valve caps for Toyota GR".
- Old and new names by product ID: `docs/new-product-names.csv`. Change the name only. Keep ID, SKU and slug.
- The page title for Google keeps the full search words: "Black tire valve caps for Toyota GR | Valve Stem Cap". See `seoName` in `src/site/templates.mjs`.
- Keep the word "for" before a car brand. The products are not made by the car brands.

## 11. Design rules

| | |
|---|---|
| Font | Archivo (`assets/fonts/archivo.woff2`), wide and bold headings |
| Text | `#171B1F`, softer text `#4A545C` |
| Dark areas | `#15191D` |
| Light grey areas | `#E6EAED`, lines `#CDD4D9` |
| Red | `#CC1119`: main buttons, Sale and errors only |
| Green | `#1D6B3A`: savings |
| Corners | About 3 to 5 px. Search box and Brands button are round |

- **Hover (mouse only):** a color slides in, in about 0.34 s. Text links draw a red line. Large photos zoom 2%. **Nothing lifts and nothing gets a shadow.** That style was tried and rejected.
- Motion is off for visitors who ask for reduced motion.
- Works from 360 px phones to large screens. Layout changes at 1120, 860, 600 and 560 px.
- Keyboard use, visible focus and labels for screen readers are built in. Keep them.
- Logo files: `logo/` (SVG and PNG, dark and white) and the browser tab icon.
- Photo classes: `k-b` photo on white, `k-c` cut-out, `k-x` full photo. Image folders: `p` large, `m` medium, `t` small.

## 12. Things the owner asked for or rejected

- Asked for: simple browsing with filters first, color choice in the list, smaller photos on white, short names, many deal combinations, a different brand for the second item, deals in the cart, a logo that matches the site.
- Rejected: separate bundle pages, very large photos, too many brands shown at once.
- Worried about: losing SEO and Google Ads links. Keep every address and product ID.

## 13. Where things are in this package

| Folder | What is in it |
|---|---|
| `html/` | The finished preview. Open `html/index.html` |
| `source/src/site/templates.mjs` | All page templates |
| `source/src/js/` | `core.js` card, prices, deal rules. `deals.js` deals box and cart. `app.js` cart, search, panels. `shop.js` filters. `product.js`, `cart.js`, `home.js`, `account.js` |
| `source/src/css/site.css` | All styles |
| `source/src/data/` | Products, brands, specs, policies as JSON |
| `source/docs/` | Design rules, WordPress plan, name list, this file |
| `logo/` | Logo files |

To build the HTML again: copy `html/assets/img` to `source/src/img`, then run `node build.mjs` inside `source/`.
In the source code, "make" means brand.

## 14. Checklist before going live

- [ ] Same address, ID and SKU for all products
- [ ] `noindex` removed, 301 redirects for bundle pages
- [ ] Deals give the right price in all 3 places and in the final order
- [ ] A test order works with every payment method
- [ ] Emails, contact form and order tracking work
- [ ] Filters, search and sort work on phone and computer
- [ ] Owner approved: names, logo, blog posts, shipping and return texts

# Design rules

## The idea: brand, part, color
Draft 3, after the owner asked for simple browsing with filters first and choices on the product card. The home page asks for a brand and a part. Every list has the parts as picture tiles on top and Brand, Color and Price beside it (a sticky bar on phones). Brand shows the 8 biggest first, with a search and "Show all".

The same part in another color is 1 card with a color choice, even where the shop has 2 products. `build.mjs` finds these pairs by name (`p.g`). Counts are counts of cards.

## Selling rules
- Every screen has 1 clear next step in red.
- Show price, what is in the pack and free shipping close to the button.
- "Best seller" comes only from the shop's own sales order (`src/data/popular.json`). Savings come only from live prices.
- No bundle pages: the owner asked to drop them. Instead product pages list the deals for that item under the buy button (2 of the same, or with matching parts), and the side cart and cart page show the same list. Percentages are the shop's own old bundle rules: 15% with a plate frame, 10% without.
- No countdowns, fake stock warnings or fake reviews.

## Color
| Name | Value | Job |
|---|---|---|
| Aluminum | `#E6EAED` | Behind products and in alternate sections |
| Rubber | `#15191D` | Top line, set section, footer |
| Logo red | `#CC1119` | Main action (buy, check out, send), the Sale link and errors. Nothing else |
| Ink / soft ink | `#171B1F` / `#4A545C` | Text |

Colored circles are always real product colors.

## Type
Archivo, one file, stored in the project. Headings are wide and bold to go with the logo. Body text is regular, 16 to 17 px.

## Shapes
Buttons 5 px corners, fields 3 px, photo tiles 4 px, search and make button round. No shadows. The ridged edge of a valve cap appears on the make button and on top of the footer only.

## Photos
Made from the shop's full-size originals (`tools/fetch_originals.py`, then `cutout.swift`, then `build_images.py`). Tiles are white with a thin line, 5 in a row on the home page and 4 in lists, and nothing sits on top except the heart.
- `k-b`: white background, blended into the tile.
- `k-c`: cut out, with a soft shadow.
- `k-x`: full photo.

## Words
Short, plain sentences and US spelling. Buttons say what happens. No claims that the live site cannot support.

## Motion
Hover (mouse only): a color slides in from the left and leaves on the right (buttons, brand boxes, choices), product tiles fill light grey from below, menu lines draw in red. Text links and questions draw a red line. Large photos zoom 2%. All of it takes 0.34 s or less (photos 0.5 s), on every link, button and card. Nothing lifts and nothing gets a shadow. The photo change, and panels (menu, cart, make, filters) that slide in for 0.42 s and out for 0.26 s. They can be swiped away. Off when the visitor asks for reduced motion.


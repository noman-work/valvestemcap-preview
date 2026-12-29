# Design rules

## The idea: your badge, part by part
Draft 2. The first screen asks "What do you drive?" and shows the 8 part types in place on a car. Tap a part: the photo shows where it goes, and the matching part for your make can go in the cart from there. The make is saved and comes first on every page. (Draft 1 used a turning cap. It was dropped because the tirevalvecap preview has the same idea.)

## Selling rules
- Every screen has 1 clear next step in red.
- Show price, what is in the pack and free shipping close to the button.
- "Best seller" comes only from the shop's own sales order (`src/data/popular.json`). Savings come only from live prices.
- Offer 1 matching set, never more, on the product page and in the cart. Discounts are the shop's own bundle rules.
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
- `k-b`: white background, blended into the tile.
- `k-c`: cut out.
- `k-x`: full photo.

## Words
Short, plain sentences and US spelling. Buttons say what happens. No claims that the live site cannot support.

## Motion
The photo change, and panels (menu, cart, make, filters) that slide in for 0.42 s and out for 0.26 s. They can be swiped away. Off when the visitor asks for reduced motion.


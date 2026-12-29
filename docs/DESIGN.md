# Design rules

## The idea: turn the cap, match the car
The shop is one big grid: part type × car make. So the main control is a tire valve cap seen from above, with a ridged edge. Turn it and all 8 main part types change to that make. The choice is saved: that make then comes first in the shop, categories, search, bundles and product pages.

## Color
| Name | Value | Job |
|---|---|---|
| Aluminum | `#E6EAED` | Behind products and in alternate sections |
| Rubber | `#15191D` | The cap, the bundle section, the footer |
| Logo red | `#CC1119` | Main action (buy, check out, send), the cap pointer and errors. Nothing else |
| Ink / soft ink | `#171B1F` / `#4A545C` | Text |

Colored circles are always real product colors.

## Type
Archivo, one file, stored in the project. Headings are wide and bold to go with the logo. Body text is regular, 16 to 17 px.

## Shapes
Buttons 5 px corners, fields 3 px, photo tiles 4 px, search and make button round. No shadows. The ridged edge appears on the cap and on the top of the footer only.

## Photos
- `k-b`: white background, blended into the tile.
- `k-c`: cut out.
- `k-x`: full photo.

## Words
Short, plain sentences and US spelling. Buttons say what happens. No claims that the live site cannot support.

## Motion
Only the cap turn and the photo change, under 300 ms. Off when the visitor asks for reduced motion.

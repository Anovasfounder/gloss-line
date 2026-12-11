# GlossLine Icons

A one-screen library of 300 GlossLine icons (200 hand-drawn, 100 brand logos) in six presets: Glass, Line, Metal, 3D, Glow and Pixel, plus three more sections: Graphics (50 abstract graphics), Illustrations (50 metal illustrations from Japanese culture) and Tools (a mockup studio). No build step and no dependencies.

The home screen shows the presets. Pick one to see its folders, then open a folder to browse every icon in that preset.

## Run

Open `index.html`, or serve the folder so clipboard image copy works in every browser:

```
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Files

| File | What it is |
|---|---|
| `icons.js` | The registry: categories plus every icon's JSON spec |
| `glossline.js` | The preset renderers. Glass is a 1:1 JS port of `glyph.py`; Metal, 3D, Glow and Pixel derive from the same spec |
| `app.js` | Interface: folders, search, sheet, exports |
| `styles.css` | Design tokens and components |
| `nav.js` | The Icons / Graphics / Illustrations / Tools switch and section deep links |
| `graphics.js`, `graphics.css` | Graphics section: 50 abstract graphics, four looks, PNG up to 4K and SVG |
| `illustrations.js`, `illustrations.css` | Illustrations section: 50 metal illustrations in 2.5D, five finishes, four angles, PNG up to 4K and SVG |
| `tools.js`, `tools.css` | Tools section: the mockup studio (templates, editor, PNG/SVG export up to 4K) |
| `tools/sheet.html` | Contact sheet: icons × presets on light and dark (`?icons=home,chat`) |
| `tools/brands.js`, `tools/append-brands.js` | Generate brand-logo specs from Simple Icons (dev-only, see the file header) |
| `.claude/skills/glossline-icons/` | Claude skill for adding icons, with one reference per preset |

## Add an icon

Append its JSON spec (the same format as `glossline-icons.md` §7) to `icons` in `icons.js`, with a `category` and `tags`:

```js
{ "name": "lock", "back": [...], "front": [...], "marks": [...], "line": [...],
  "category": "essentials", "tags": ["security", "private"] }
```

Every preset, theme, colour and export is generated from the spec, so a new icon appears in all six presets. Check it with `tools/sheet.html?icons=lock`.

## Presets

| Preset | Built from | Notes |
|---|---|---|
| Glass | back, front, marks | Locked GlossLine material. 48 px and up |
| Line | line, line_fill | Any size; React export |
| Metal | back, front, marks | Chrome pane on gunmetal; colour anodises the back. 48 px and up |
| 3D | back, front, marks | Extruded clay with side walls and a ground shadow. 48 px and up |
| Glow | line, line_fill | Neon tube with halo and hot core. Best on dark, 32 px and up |
| Pixel | back, front, marks | Sampled onto a 20 × 20 grid with outline and shading. Export at multiples of 20 |

## Brands

The Brands folder holds 100 social app and tool logos. Each one is an app tile with the logo as its front pane, so it renders in every preset. Inside Brands there is a seventh preset, **Original**: the logo as the brand draws it, in black & white or its official colour (pick **Brand colour** in the colour row; in other presets it tints the tile). Logo paths come from [Simple Icons](https://simpleicons.org) (CC0); the logos are trademarks of their owners.

## Graphics: abstract graphics

The **Graphics** switch at the top left opens 50 abstract graphics, each a shape with a meaning (Bolt: energy, Summit: growth, Shield: trust…), lit from one sharp edge and fading into the dark. Pick a look (**Glass**, **Grainy**, **Gradient**, **Pixel**), a palette (12 curated gradients, or Auto for each graphic's own) and a background (tile, full bleed or transparent), then export PNG at 1K, 2K or 4K, or SVG. `#graphics/<id>` opens one graphic.

A graphic in `graphics.js` is `{ id, name, meaning, pal, light, parts }` on the 128 grid: `parts` are filled paths `{ d }` or round strokes `{ d, w }`; `light` is `[x1, y1, x2, y2]` (bright edge to fade) or `[cx, cy, r]` for light from a centre. Shapes may bleed past the tile; the tile clips them.


## Illustrations: metal Japan in 2.5D

The **Illustrations** switch opens 50 illustrations from Japanese culture: blades and armour (katana, kunai, shuriken, tsuba, kabuto), shrine and temple (torii, pagoda, stone lantern, chōchin, daruma, kitsune mask…), neon and street (LED tiles, a ramen sign, a countdown display, walk signal, rail crossing, vending machine, gacha, shinkansen…), craft (sensu, tetsubin, soroban, hanko, paper crane, taiko…), food (ramen, bento, sushi, dango, onigiri) and nature (Fuji, seigaiha, sakura, koi, ginkgo).

Every piece is drawn in real depth: each part is extruded toward the viewer at a set angle, so it reads as 3D while staying a vector. Pick a **finish** (**Chrome**, **Gold**, **Holo** are lit metal with a specular bevel light; **Voxel** rebuilds the piece from cubes; **Halftone** prints it in dots with a pink accent), an **angle** (Flat, Left, Right, Top), a depth and a background, then export PNG at 1K, 2K or 4K, or SVG. In the large view the light follows the pointer and the export keeps the light where you left it. `#illustrations/<id>` opens one piece.

An illustration in `illustrations.js` is `{ id, name, jp, meaning, cat, rot?, parts }` on a 256 grid. Each part is `{ d, m, z, at }`: a path, a material (`m` main metal, `s` second metal, `a` lacquer accent, `d` dark, `w` pearl, `e` enamel, `g` lit LED or neon, `u` unlit LED, with `c` for the colour), its depth `z` and where its back sits (`at`). Parts are drawn back to front; `w` makes a part a stroke, `eo` cuts holes, `dir: "h"` turns the metal bands for round things, and `x`, `y`, `r`, `k`, `o`, `fx` move, rotate, scale and mirror it.
## Tools: mockup studio

The **Tools** switch opens the mockup studio (`#tools`, or `#tools/showreel`). The editor works like a phone editing app: the canvas in the middle, a dock of tools at the bottom (Text, Background, Colours, Elements, Media), and each tool opens a sheet with swatch carousels, font chips, sliders and toggles. Tap anything on the canvas to edit it, double-click text to type on it, then **Export** PNG (HD, 2K, 4K) or SVG, optionally with a transparent background. Edits autosave per template; ⌘Z / ⇧⌘Z undo and redo, ⌘E exports.

A template in `tools.js` is `{ id, name, w, h, tools, fields, render(values, { transparent }) }`. Each field names the dock `tool` that edits it; types are `text` (with `<id>Font`, `<id>Color`, `<id>Size` companions), `color`, `select`, `toggle` and `image`. `render` returns SVG; give each element a field controls `data-f="<field id>"`, and skip the background when `transparent` is set. Text uses system fonts so exports match on the same machine.

## Add a preset

Register it in the `styles` list in `glossline.js` with `id`, `label`, `render`, `previewMin`, `native` (the name for "no colour"), `blurb` and `hint`. The renderer takes the icon spec, theme, accent and size and returns an SVG. The home cards, pickers, dock, `S` shortcut, ZIP export and deep links all read that list. Also add a `SHOWCASE` entry in `app.js`, a `.pc-<id>` stage in `styles.css`, and a file in `.claude/skills/glossline-icons/presets/`.

## Add a folder

Add `{ id, label, symbol, blurb }` to `categories` in `icons.js`. `symbol` is the name of an icon that represents the folder. The bento layout fits 8 small folders next to "All icons". If you add more, adjust `.bento` in `styles.css`.

## Deep links

`#metal` opens a preset's folders. `#metal/files` opens a folder in that preset, and `#metal/files/documents` selects an icon. The older `#files/documents` form still works.

## Phones

Under 860 px, tapping a folder morphs the card into the sheet, with a loading skeleton while it grows. A floating dock replaces the header controls: Recents, a preset pill (tap to cycle), canvas, Favorites. Tapping an icon opens its details as a second sheet.

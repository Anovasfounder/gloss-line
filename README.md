# GlossLine Icons

A one-screen library of 300 GlossLine icons (200 hand-drawn, 100 brand logos) in six presets: Glass, Line, Metal, 3D, Glow and Pixel, plus a Tools section with a mockup studio. No build step and no dependencies.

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

## Tools: mockup studio

The **Tools** switch at the top left opens the mockup studio (`#tools`, or `#tools/<template-id>` for one template). Pick a template, edit every field from the panel or click an element on the canvas (double-click text to type on it), then export PNG at 1×, 2× or 4K, or SVG, optionally with a transparent background. Edits autosave per template in the browser; ⌘Z / ⇧⌘Z undo and redo, ⌘E opens export.

A template in `tools.js` is `{ id, name, cat, w, h, tag, fields, render(values, { transparent }) }`. Field types: `text`, `textarea`, `color`, `image`, `icon`, `select`. `render` returns SVG markup; give every element a field controls `data-f="<field id>"` so it is clickable on the canvas, and skip the background when `transparent` is set. The eight current templates are samples to be replaced by the real mockups.

## Add a preset

Register it in the `styles` list in `glossline.js` with `id`, `label`, `render`, `previewMin`, `native` (the name for "no colour"), `blurb` and `hint`. The renderer takes the icon spec, theme, accent and size and returns an SVG. The home cards, pickers, dock, `S` shortcut, ZIP export and deep links all read that list. Also add a `SHOWCASE` entry in `app.js`, a `.pc-<id>` stage in `styles.css`, and a file in `.claude/skills/glossline-icons/presets/`.

## Add a folder

Add `{ id, label, symbol, blurb }` to `categories` in `icons.js`. `symbol` is the name of an icon that represents the folder. The bento layout fits 8 small folders next to "All icons". If you add more, adjust `.bento` in `styles.css`.

## Deep links

`#metal` opens a preset's folders. `#metal/files` opens a folder in that preset, and `#metal/files/documents` selects an icon. The older `#files/documents` form still works.

## Phones

Under 860 px, tapping a folder morphs the card into the sheet, with a loading skeleton while it grows. A floating dock replaces the header controls: Recents, a preset pill (tap to cycle), canvas, Favorites. Tapping an icon opens its details as a second sheet.

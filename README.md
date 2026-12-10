# GlossLine Icons

A one-screen library of 200 GlossLine icons in six presets: Glass, Line, Metal, 3D, Glow and Pixel. No build step and no dependencies.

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
| `tools/sheet.html` | Contact sheet: icons × presets on light and dark (`?icons=home,chat`) |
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

## Add a preset

Register it in the `styles` list in `glossline.js` with `id`, `label`, `render`, `previewMin`, `native` (the name for "no colour"), `blurb` and `hint`. The renderer takes the icon spec, theme, accent and size and returns an SVG. The home cards, pickers, dock, `S` shortcut, ZIP export and deep links all read that list. Also add a `SHOWCASE` entry in `app.js`, a `.pc-<id>` stage in `styles.css`, and a file in `.claude/skills/glossline-icons/presets/`.

## Add a folder

Add `{ id, label, symbol, blurb }` to `categories` in `icons.js`. `symbol` is the name of an icon that represents the folder. The bento layout fits 8 small folders next to "All icons". If you add more, adjust `.bento` in `styles.css`.

## Deep links

`#metal` opens a preset's folders. `#metal/files` opens a folder in that preset, and `#metal/files/documents` selects an icon. The older `#files/documents` form still works.

## Phones

Under 860 px, tapping a folder morphs the card into the sheet, with a loading skeleton while it grows. A floating dock replaces the header controls: Recents, a preset pill (tap to cycle), canvas, Favorites. Tapping an icon opens its details as a second sheet.

# GlossLine Icons

A one-screen library of 200 GlossLine icons in Glass and Line. No build step and no dependencies.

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
| `glossline.js` | The GlossLine renderer (a 1:1 JS port of `glyph.py`) |
| `app.js` | Interface: folders, search, sheet, exports |
| `styles.css` | Design tokens and components |

## Add an icon

Append its JSON spec (the same format as `glossline-icons.md` §7) to `icons` in `icons.js`, with a `category` and `tags`:

```js
{ "name": "lock", "back": [...], "front": [...], "marks": [...], "line": [...],
  "category": "essentials", "tags": ["security", "private"] }
```

Every variant (Glass or Line, light or dark, accent) and every export is generated from the spec.

## Add a style

Register the style in `glossline.js` with an ID, label, renderer, minimum preview size, and preview help text. The renderer takes the icon spec, theme, accent, and size and returns an SVG. The style pickers, keyboard shortcut, and ZIP export read the same registry.

## Add a folder

Add `{ id, label, symbol, blurb }` to `categories` in `icons.js`. `symbol` is the name of an icon that represents the folder. The bento layout fits 8 small folders next to "All icons". If you add more, adjust `.bento` in `styles.css`.

## Deep links

`#files` opens a folder. `#files/documents` opens it with an icon selected.

## Phones

Under 860 px, tapping a folder morphs the card into the sheet, with a loading skeleton while it grows. A floating dock replaces the header controls: Recents, Glass/Line, canvas, Favorites. Tapping an icon opens its details as a second sheet.

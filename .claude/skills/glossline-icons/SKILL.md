---
name: glossline-icons
description: Add, fix or review icons in the GlossLine library (icons.js) so they render correctly in all six presets (Glass, Line, Metal, 3D, Glow, Pixel). Use whenever the user asks to add icons, add more icons, add a set or category of icons, fix an icon, or says "icon: <keyword>" in this project. Also use when adding or changing a preset renderer in glossline.js.
---

# GlossLine icons: one spec, six presets

Every icon in this library is ONE JSON spec in `icons.js`. All six presets are renderers in `glossline.js` that read that same spec:

| Preset | Reads | Reference |
|---|---|---|
| Glass | `back`, `front`, `marks`, `rule` | [presets/glass.md](presets/glass.md) |
| Line | `line`, `line_fill` | [presets/line.md](presets/line.md) |
| Metal | `back`, `front`, `marks`, `rule` | [presets/metal.md](presets/metal.md) |
| 3D | `back`, `front`, `marks`, `rule` | [presets/3d.md](presets/3d.md) |
| Glow | `line`, `line_fill` | [presets/glow.md](presets/glow.md) |
| Pixel | `back`, `front`, `marks` (falls back to `line`) | [presets/pixel.md](presets/pixel.md) |

| Original (Brands only) | `brand.d`, `brand.hex` | [presets/original.md](presets/original.md) |

So **adding an icon = writing one good spec**. Never add per-preset data, per-icon effects or per-icon renderer tweaks. If an icon looks wrong in one preset, fix the spec's geometry, not the renderer.

## Adding icons ("add 10 travel icons", "icon: rocket", "add more finance icons")

1. **Read** [reference/spec.md](reference/spec.md) (grammar, grid, recipes, path rules) and copy the proportions of the closest existing icon in `icons.js`. `grep -n '"name": "<similar>"' icons.js`.
2. **Check for duplicates**: `grep -c '"name": "<name>"' icons.js` must be 0. Names are kebab-case.
3. **Pick a category** from `categories` in `icons.js`. Only add a new category if the user asks or none fits; a new category needs `{ id, label, symbol, blurb }`, a `TINT` entry and a `PILL` entry in `app.js`, and the bento in `styles.css` holds 8 small folders.
4. **Write the spec** for each icon: `name`, `back`, `front`, `marks`, `line`, optional `line_fill` and `rule`, plus `category` and 4-6 lowercase search `tags`. Append it to the `icons` array (keep the file valid JS: `node --check icons.js`).
5. **Respect every preset's constraints at once.** The checklist below is the union of the per-preset rules.
6. **Verify visually** with the contact sheet (next section). Look at every preset on light and dark. Fix geometry and re-render until all six pass.
7. **Report**: which icons were added (name, category, recipe), and the QA result. If you could not view the render, say the visual check was not done.

### Combined checklist (all presets)

- [ ] Glass layers: `front` overlaps `back` (except Solo); paths inside one layer never touch or overlap; no sharp corners.
- [ ] Shapes stay in 14 → 114 and centre within 3 units of (64, 64). 3D shrinks the art to 90 % and adds an 8-unit side wall, so anything outside 12 → 116 will clip in 3D.
- [ ] Shapes are at least 12 units thick and gaps at least 5. **Pixel** samples on 6.4-unit cells: a gap under ~7 units or a part under ~8 units thick disappears at 20 × 20.
- [ ] Marks: 0-3, stroke `w` 8-10, at least 10 units clear of the front edge. **Metal and 3D** draw a 1.3-unit lip under each mark, so keep that clearance. **Pixel** draws marks one cell thick: marks closer than ~7 units merge.
- [ ] Dots in `marks` (fill) and `line_fill` are written as circles `M x y A r r 0 1 0 ...` (start at the left edge, centre = x + r). Glow and Pixel locate dot centres from that form.
- [ ] `line` is the same object as the glass layers, on 17 → 111, hidden segments removed. Glow is built ONLY from `line` + `line_fill`, so a missing or sloppy line twin breaks Glow too.
- [ ] Numbers and letters are paths, never text.

## Adding brand logos ("add Slack", "add 20 more brands")

Brand icons are NOT drawn by hand. They come from Simple Icons (CC0 path data, official colours) through `tools/brands.js`, which builds one spec per brand:

- `back`: the app tile `rr(14, 14, 100, 100, 28)`; `front`: the logo fitted to 62 units; `line`: tile outline `rr(17, 17, 94, 94, 26)`; `line_fill`: the logo at 54 units; `brand: { title, hex, d }` with the logo at 100 units for the Original preset; `category: "brands"`.

Steps: add the Simple Icons slugs to a `GROUPS` line in `tools/brands.js` (with a friendly name in `NAME` if the slug is run together), then follow the usage comment at the top of that file (install `simple-icons` + `svgpath` in a temp folder, generate, then `tools/append-brands.js`, which skips names already present). Check the contact sheet with `&presets=glass,line,glow,pixel,original`.

Simple Icons has removed some brands at their owners' request (LinkedIn, Slack, Microsoft Teams, Skype, Canva, Salesforce, OpenAI, VS Code, Gemini, Amazon …). If a slug is missing, tell the user instead of drawing the logo from memory: a hand-drawn trademark will be inaccurate. Pixel is the lossiest preset for detailed logos (thin rings turn into one-pixel lines); that is expected at 20 × 20.

## Verifying: the contact sheet

`tools/sheet.html` renders icons in every preset on light and dark:

```
tools/sheet.html?icons=rocket,plane,map         # specific icons
tools/sheet.html                                # the 12 newest icons
&presets=pixel,3d   &size=96   &accent=%23ff453a   &theme=dark
```

Screenshot it headless (no server needed; the path has a trailing space in the folder name, encoded as `%20`):

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=760,1400 --virtual-time-budget=4000 \
  --screenshot=<scratchpad>/sheet.png \
  "file://<repo path, url-encoded>/tools/sheet.html?icons=<names>"
```

Then Read the PNG and check each row against the checklist. A red "Not in icons.js" line means a name typo.

## Adding or changing a preset

Presets live in the `styles` registry at the bottom of `glossline.js`: `{ id, label, render, previewMin, native, blurb, hint, react? }`. The home screen cards, sheet and crumb switchers, dock, `S` shortcut, ZIP export and deep links (`#<preset>/<folder>/<icon>`) all read that registry. A new preset also needs:

- A `SHOWCASE` entry (three icon names) in `app.js` and a `.pc-<id>` stage background (light and dark) in `styles.css`.
- A reference file in `presets/` and a row in the table above.
- A render over the WHOLE library (`tools/sheet.html?icons=` with every name, in batches) before calling it done. A preset renderer must work for every existing spec, with no per-icon exceptions.

Changing a preset's material changes all 200+ icons at once: only do it when the user asks for a change to the look, and re-check the contact sheet across categories afterwards.

# GlossLine spec grammar

The source of truth for every icon. Condensed from the original `glossline-icons.md` design doc (v1.0).

## Style DNA

A dark glossy solid behind (`back`), a frosted pane in front (`front`), and a few fat, round-ended ink strokes on top (`marks`). The Line twin (`line`) is the same object drawn as one-weight strokes.

1. **Two depths.** One back mass and one front pane. Their overlap is the signature.
2. **Soft geometry.** Squircles, circles, pill ends. No sharp corner anywhere (round tips by at least 3).
3. **Rounded ink.** Thick, round caps and joins, few strokes.
4. **Radical simplicity.** The silhouette must read in under a second at 32 px.

## Grid (units on a 128 × 128 canvas)

| Token | Value |
|---|---|
| Safe area | 12 → 116 |
| Glass shape coordinates | normally 14 → 114, longest side 96-102 (84 minimum) |
| Centre | bounding box centre within 3 units of (64, 64) |
| Corner radius | large container 20-22, medium 16-18, small nub = half its width |
| Minimum shape thickness / gap | 12 / 5 (Pixel wants ~8 / ~7, see presets/pixel.md) |
| Glass ink stroke `w` | 10 primary, 9 numerals, 8 glint |
| Ink dot radius | 6-7 |
| Ink clearance from front edge | 10 minimum, from the stroke's outer edge |
| Line stroke | 9 (fixed), coordinates 17 → 111 |
| Line dot radius | 6 |

Whole-number coordinates. Prefer axis-aligned and 45° construction. Mirror symmetric objects around x = 64.

## Composition recipes (choose one)

| Recipe | Layout | Use for |
|---|---|---|
| Stack | Two similar shapes; back up-right, front down-left, offset about 30 × 28 | documents, copy, chat, users |
| Pocket | Full-size back; front covers the lower 55-65 % | calendar, folder, wallet, inbox |
| Inset | Large back; small front inside or touching the bottom edge | home, lock, camera, shop |
| Lens | Large front pane; smaller back parts peeking out | search, bell, award, location |
| Solo | One pane (front only) or one solid (back only) with centred ink | plus, check, close, arrows |

In Stack and Pocket, 25-65 % of the back stays uncovered. Front must overlap back (except Solo).

## JSON spec

```json
{
  "name": "kebab-case-keyword",
  "rule": "nonzero",
  "back":  ["SVG path d"],
  "front": ["SVG path d"],
  "marks": [
    {"d": "SVG path d", "w": 10},
    {"type": "fill", "d": "M x y A r r 0 1 0 x+2r y A r r 0 1 0 x y Z"}
  ],
  "line":      ["stroked SVG path d"],
  "line_fill": ["M x y A 6 6 0 1 0 x+12 y A 6 6 0 1 0 x y Z"],
  "category": "essentials",
  "tags": ["four", "to", "six", "tags"]
}
```

Path rules:
- Paths inside the same layer must not overlap or touch: merge joined parts into ONE outline.
- Holes: `"rule": "evenodd"` with outer and inner contour in the same path string.
- A thick line (handle, shackle) is a closed filled outline in `back` or `front`, never a stroke.
- Text and numbers are paths. No transforms, images, colours or effects in a spec.
- `rule` and `line_fill` are optional. Use `[]` for an unused layer.
- Line twin: redraw the same idea as strokes; do not just outline both glass layers. Remove hidden segments.

Path formulas:

```
Rounded rect (x,y,w,h,r):
M x+r y H x+w-r A r r 0 0 1 x+w y+r V y+h-r A r r 0 0 1 x+w-r y+h
H x+r A r r 0 0 1 x y+h-r V y+r A r r 0 0 1 x+r y Z

Circle (cx,cy,r):  M cx-r cy A r r 0 1 0 cx+r cy A r r 0 1 0 cx-r cy Z
```

## Thinking process for a keyword

1. Noun: turn the keyword into one physical object (actions become their usual symbol).
2. Silhouette: at most 4 primitives.
3. Split: back = mass/context, front = the identifying part.
4. Recipe from the table. 5. Ink: 0-3 marks. 6. Line twin on 17 → 111.
7. Squint test at 32 px. 8. Render the contact sheet, inspect, fix.

If a keyword has two meanings (bank, pin), pick the usual app-UI meaning and say which.

## Never

Sharp corners · more than two depth layers · fonts or `<text>` · thin hairline details · mixed stroke weights in Line · emoji faces or mascots · a brand's logo · editing a renderer for a single icon.

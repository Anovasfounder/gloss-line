# Preset: Line

**Look:** one 9-unit stroke, round caps and joins, filled dots. Renderer: `line()` in `glossline.js`, React export `lineJSX()` (stroke follows `currentColor`).

**Reads:** `line`, `line_fill` only.

**Colour:** `#111114` on light, `#F5F5F7` on dark; a colour replaces the stroke.

**Spec checks specific to Line**
- Coordinates 17 → 111 (the stroke adds 4.5).
- Same object and proportions as the glass layers, hidden segments removed (a gap or a clean junction, never both outlines).
- Dots are `line_fill` circles of radius 6, written `M x y A 6 6 0 1 0 x+12 y A 6 6 0 1 0 x y Z`.
- Never vary the stroke width.

**Sizes:** any size; the default for small UI. **Glow is built from the same `line` data**, so a broken Line twin breaks Glow too.

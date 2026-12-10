# Preset: Pixel

**Look:** hand-shaded pixel art on a 20 × 20 grid: a dark 1-pixel outline, flat fills, a highlight row on top, a shadow row at the bottom, a dark seam where the front meets the back, and one-pixel ink. Renderer: `pixel()` + `pixelGrid()` in `glossline.js`.

**Reads:** `back`, `front`, `marks`, `rule`. If an icon has neither `back` nor `front`, its `line` paths (12 wide) become the body.

**How it is built (all automatic, in the browser via `Path2D`)**
1. Each 6.4-unit cell is sampled 5 × 5. A cell is body if ≥ 40 % is covered; front wins over back when it covers more.
2. Stroke marks are sampled at most 0.9 cell wide, so ink comes out one pixel thick; a cell is ink at ≥ 28 % coverage.
3. Fill-mark dots written as circles (`M x y A r ...`) snap to whole cells (1 × 1 at r = 6-7).
4. Corners are squared: an empty cell gets filled when both orthogonal neighbours and the diagonal between them are the same layer, so round corners become a single notch.
5. Colours: outline `#0E0E11`; back `#73737C / #3C3C43 / #1F1F24` (highlight / base / shadow), dark theme `#D6D6DE / #9E9EA9 / #6E6E79`; front `#FFFFFF / #E6E6EB / #BDBDC6`; ink `#202025` on the front, white on the back. Colour tints the back.
6. Output is merged `<rect>` runs with `shape-rendering="crispEdges"`. Grids are cached per icon.

**Spec checks specific to Pixel**
- Gaps under ~7 units close up, and parts under ~8 units thick vanish. Glass minimums (12 / 5) are mostly enough; check thin handles, pins and bubble tails.
- Ink marks closer than ~7 units merge into one blob. Numerals (w 9) need about 5 cells of height to stay readable.
- Dots must use the circle form so they snap cleanly.
- Diagonal-heavy shapes (stars, hearts' tips, roof points) lose their point. If the point carries the meaning, make the tip a little blunter and wider in the spec.

**Sizes:** any. Export at multiples of 20 (40, 80, 160, 320 …) so every pixel stays square.

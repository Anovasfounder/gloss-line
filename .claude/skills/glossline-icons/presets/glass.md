# Preset: Glass

**Look:** a charcoal glossy solid behind a frosted silver pane, dark round ink on the pane. The original GlossLine material. Renderer: `glass()` in `glossline.js`. LOCKED: mirrors the Python `glyph.py` 1:1; never edit it for one icon.

**Reads:** `back`, `front`, `marks`, `rule`.

**Material (paint order):** back gradient `#55555C → #2E2E33 → #141417` · back sheen · back rim · contact shadow of the front onto the back only · opaque front `#FFFFFF → #E9E9ED → #C6C6CD` · the back blurred into the front (frost, 0.34) · front hairline and rim · ink `#26262B` (white if there is no front). Dark theme: back `#B9B9C3 / #8E8E99 / #666670`. Colour tints the back.

**Spec checks specific to Glass**
- The front must overlap the back (except Solo), or the frost disappears.
- No seams: paths in one layer never touch, since each gets its own rim.
- Ink 10 units clear of the front edge.

**Sizes:** 48 px and up (`previewMin: 48`). Below that, Line.

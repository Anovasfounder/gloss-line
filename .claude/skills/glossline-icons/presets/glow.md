# Preset: Glow

**Look:** neon tubes. A wide halo, a tight bloom, the coloured tube and a white-hot core, drawn from the Line twin. Renderer: `glow()` in `glossline.js`.

**Reads:** `line`, `line_fill` only (exactly like Line).

**Material**
- Tube colour: a diagonal gradient across the canvas (user space 18,16 → 110,112). Native **Neon**: cyan `#22D3EE` → indigo `#6366F1` → magenta `#C026D3`. A colour replaces it with that hue's ramp.
- Halo: stroke 13, blur 7 (opacity 0.95 dark / 0.7 light). Bloom: stroke 10, blur 2.4. Tube: stroke 9.
- Core: stroke 3.2 white on dark; on light, stroke 2.4 in the tube's first colour mixed 60 % with white.
- Dot cores: a circle of 0.42 × r at the dot's centre. The centre is parsed from `M x y A r ...`, so `line_fill` dots MUST use that circle form (start at the left edge).

**Spec checks specific to Glow**
- Overlapping or doubled `line` paths glow twice as bright where they overlap: never duplicate a segment.
- Line ends closer than ~6 units blur into each other: keep the 5-unit gap rule with a little extra.
- Paint extends ~10 units past the line because of the halo. Line paths already stay in 17 → 111, which keeps the halo inside the canvas.

**Sizes:** best at 32 px and up, on dark backgrounds. Uses blurs: place with `<img>`.

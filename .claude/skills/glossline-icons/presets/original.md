# Preset: Original (brands only)

**Look:** the brand's own logo, flat. Renderer: `original()` in `glossline.js`. Registered with `brandOnly: true`, so it is NOT a home preset: it shows up in the pickers only inside the Brands folder, and leaving Brands returns to the last real preset.

**Reads:** `brand.d` (the logo fitted to a 100-unit box centred on 64, 64) and `brand.hex`. Icons without `brand` fall back to Glass.

**Colour**
- No colour ("Black & white"): `#111114` on light, `#F5F5F7` on dark.
- "Brand colour" (`S.color === "brand"`): the official `brand.hex`. Near-black logos switch to white on dark, near-white logos to black on light, so they never vanish.
- Any other colour paints the logo in that colour.

In the six other presets, "Brand colour" tints the back layer (the app tile) with `brand.hex`.

# Preset: Metal

**Look:** a polished chrome pane over a brushed gunmetal plate. Sharp horizon-line reflections, a machined bevel, one diagonal glint on the chrome, engraved ink. Renderer: `metal()` in `glossline.js`.

**Reads:** `back`, `front`, `marks`, `rule` (the same layers as Glass).

**Material**
- Back (gunmetal): vertical stops `#A3A9B3 → #4C515A → #1E2126` (horizon at 49 %) `→ #2E323A → #737983 → #2F333A`, plus a soft horizontal brushed sweep. Dark theme uses the lighter `METAL.dark` ramp.
- Front (chrome): `#FFFFFF → #E6E9ED → #AEB4BE → #7E8591` (horizon at 50 %) `→ #D6DAE0 → #F8F9FA → #B3B8C1`, plus one diagonal glint band.
- Both: a 5-unit bevel stroke clipped inside (bright top, dark bottom) and a 1.1-unit dark machined edge.
- Contact shadow of the front onto the back (black 45 %, down 2.5, blur 2.2).
- Ink is engraved: a white lip 1.3 units below, then the cut (`#23262C` on chrome, `#F4F6F8` on gunmetal when there is no front).
- Colour anodises the back plate (the chrome pane stays silver). "No colour" is labelled **Chrome**.

**Spec checks specific to Metal**
- Gradients are in each shape's bounding box, so a very wide, short shape gets a squashed horizon. That is fine; don't split shapes to "fix" it.
- The engraved lip sits 1.3 units under each mark: keep the 10-unit ink clearance so the lip never touches the pane edge.

**Sizes:** 48 px and up. Uses gradients and one blur: place with `<img>`.

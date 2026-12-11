/* GlossLine Graphics · 50 abstract graphics in four looks: Glass, Grainy, Gradient, Pixel.
   A graphic is { id, name, meaning, tags, pal, light: [x1, y1, x2, y2], parts }, drawn on the
   same 128 grid as the icons. `light` runs from the bright, sharp edge to where the shape fades
   out; `parts` are filled paths { d } or round-capped strokes { d, w }. Shapes may bleed past
   the tile (6 → 122): the tile clips them, which is the look. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.32,.72,0,1)", SPRING = "cubic-bezier(.34,1.4,.64,1)";

  /* ---------- Shape helpers (all output SVG path data on the 128 grid) ---------- */
  const f = (n) => +n.toFixed(2);
  // mix a colour toward white by t (0..1)
  const tint = (h, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) + (255 - parseInt(h.slice(i, i + 2), 16)) * t).toString(16).padStart(2, "0")).join("");
  const circle = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 0 ${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 0 ${f(cx - r)} ${f(cy)}Z`;
  const ring = (cx, cy, R, r) => circle(cx, cy, R) + `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx - r)} ${f(cy)}Z`;
  // polygon with rounded corners (radius r, clamped to half of each edge)
  function rpoly(pts, r = 6) {
    const n = pts.length;
    let d = "";
    for (let i = 0; i < n; i++) {
      const p = pts[(i - 1 + n) % n], c = pts[i], q = pts[(i + 1) % n];
      const l1 = Math.hypot(c[0] - p[0], c[1] - p[1]), l2 = Math.hypot(q[0] - c[0], q[1] - c[1]);
      const k = Math.min(r, l1 / 2, l2 / 2);
      const a = [c[0] + ((p[0] - c[0]) / l1) * k, c[1] + ((p[1] - c[1]) / l1) * k];
      const b = [c[0] + ((q[0] - c[0]) / l2) * k, c[1] + ((q[1] - c[1]) / l2) * k];
      d += `${i ? "L" : "M"}${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`;
    }
    return d + "Z";
  }
  function star(cx, cy, R, r, n, rot = -90, round = 4) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = ((rot + (i * 180) / n) * Math.PI) / 180, rr = i % 2 ? r : R;
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return rpoly(pts, round);
  }
  // soft-tipped starburst: tips are rounded blobs, valleys smooth
  function burst(cx, cy, R, r, n, rot = -90) {
    let d = "";
    for (let i = 0; i < n; i++) {
      const a0 = ((rot + (i * 360) / n) * Math.PI) / 180, a1 = ((rot + ((i + 0.5) * 360) / n) * Math.PI) / 180, a2 = ((rot + ((i + 1) * 360) / n) * Math.PI) / 180;
      const tip = [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], val = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r], nxt = [cx + Math.cos(a2) * R, cy + Math.sin(a2) * R];
      if (!i) d += `M${f(tip[0])} ${f(tip[1])}`;
      d += `Q${f(val[0])} ${f(val[1])} ${f(nxt[0])} ${f(nxt[1])}`;
    }
    return d + "Z";
  }
  function crescent(ax, ay, ar, bx, by, br) {
    const dx = bx - ax, dy = by - ay, dd = Math.hypot(dx, dy);
    const a = (ar * ar - br * br + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, ar * ar - a * a));
    const mx = ax + (a * dx) / dd, my = ay + (a * dy) / dd;
    const p1 = [mx + (h * dy) / dd, my - (h * dx) / dd], p2 = [mx - (h * dy) / dd, my + (h * dx) / dd];
    return `M${f(p1[0])} ${f(p1[1])}A${ar} ${ar} 0 1 0 ${f(p2[0])} ${f(p2[1])}A${br} ${br} 0 0 1 ${f(p1[0])} ${f(p1[1])}Z`;
  }
  function sector(cx, cy, r, a0, a1) {
    const p = (a) => [cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
    const s = p(a0), e = p(a1);
    return `M${cx} ${cy}L${f(s[0])} ${f(s[1])}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(e[0])} ${f(e[1])}Z`;
  }
  function spiral(cx, cy, turns = 2.4, r0 = 4, gap = 15) {
    let d = "";
    const steps = Math.round(turns * 48);
    for (let i = 0; i <= steps; i++) {
      const t = (i / 48) * Math.PI * 2, r = r0 + (gap * t) / (Math.PI * 2);
      d += `${i ? "L" : "M"}${f(cx + Math.cos(t) * r)} ${f(cy + Math.sin(t) * r)}`;
    }
    return d;
  }
  const rect = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  const ellipse = (cx, cy, rx, ry, rot) => `M${f(cx - rx)} ${cy}A${rx} ${ry} ${rot} 1 0 ${f(cx + rx)} ${cy}A${rx} ${ry} ${rot} 1 0 ${f(cx - rx)} ${cy}Z`;

  /* ---------- Palettes: highlight, body, deep, tail ---------- */
  const PALETTES = [
    { id: "ember", label: "Ember", c: ["#fff3ea", "#ff7a45", "#ff2d1a", "#7a0a05"] },
    { id: "aurora", label: "Aurora", c: ["#e6f6ff", "#38a8ff", "#5b2cff", "#b23cff"] },
    { id: "dodge", label: "Dodge", c: ["#ffffff", "#e9ff3a", "#22d15a", "#2a2cff"] },
    { id: "sunset", label: "Sunset", c: ["#fff4e2", "#ffb347", "#ff4f8b", "#6a2cff"] },
    { id: "ocean", label: "Ocean", c: ["#eafffb", "#2ee6d6", "#1e7bff", "#1a2a8f"] },
    { id: "candy", label: "Candy", c: ["#fff0fb", "#ff7ad9", "#a95bff", "#3b2cff"] },
    { id: "lime", label: "Lime", c: ["#f8ffe2", "#b6ff3a", "#00c27a", "#004d40"] },
    { id: "gold", label: "Gold", c: ["#fffbe8", "#ffd24a", "#ff9a1f", "#7a3b00"] },
    { id: "ultra", label: "Ultraviolet", c: ["#f4ebff", "#c084fc", "#7c3aed", "#1e1b4b"] },
    { id: "peach", label: "Peach", c: ["#fff6f0", "#ffb199", "#ff6f91", "#8e3b6b"] },
    { id: "mint", label: "Mint", c: ["#effff8", "#7cf5c6", "#29b6f6", "#3949ab"] },
    { id: "mono", label: "Mono", c: ["#ffffff", "#d9d9e0", "#8a8a96", "#2a2a30"] },
  ];
  const PAL = Object.fromEntries(PALETTES.map((p) => [p.id, p]));

  /* ---------- The 50 graphics ---------- */
  const S = (d, w) => ({ d, w });
  const F = (d) => ({ d });
  const GRAPHICS = [
    { id: "bolt", name: "Bolt", meaning: "Energy, speed", pal: "ember", light: [36, 72, 120, 40], parts: [F(rpoly([[66, -6], [44, 60], [74, 60], [52, 134], [140, 134], [140, -6]], 5))] },
    { id: "dawn", name: "Dawn", meaning: "A new start", pal: "aurora", light: [40, 122, 124, 48], parts: [F(circle(122, 122, 82))] },
    { id: "summit", name: "Summit", meaning: "Growth, ambition", pal: "ember", light: [28, 124, 98, 70], parts: [F("M64 44C70 44 100 98 108 134H20C28 98 58 44 64 44Z")] },
    { id: "return", name: "Return", meaning: "Go back, rewind", pal: "aurora", light: [44, 56, 124, 80], parts: [F(rpoly([[42, 56], [134, -6], [134, 134], [112, 134], [96, 74]], 5))] },
    { id: "burst", name: "Burst", meaning: "Launch, celebrate", pal: "dodge", light: [66, 62, 60], parts: [F(burst(66, 62, 50, 30, 11))] },
    { id: "orbit-arc", name: "Arc", meaning: "Progress, momentum", pal: "dodge", light: [20, 122, 112, 6], parts: [S("M118 -6C116 62 70 112 -6 122", 22)] },
    { id: "cross", name: "Cross", meaning: "Connection, crossing", pal: "dodge", light: [64, 64, 72], parts: [F(rpoly([[-6, -6], [58, 64], [-6, 134]], 4)), F(rpoly([[134, -6], [70, 64], [134, 134]], 4))] },
    { id: "rise", name: "Rise", meaning: "Growth, up and to the right", pal: "lime", light: [22, 108, 104, 26], parts: [S("M26 102L96 32", 20), S("M54 30H98V74", 20)] },
    { id: "play", name: "Play", meaning: "Media, start", pal: "candy", light: [40, 30, 104, 96], parts: [F(rpoly([[38, 22], [108, 64], [38, 106]], 12))] },
    { id: "loop", name: "Loop", meaning: "Whole, cycle", pal: "ocean", light: [20, 108, 108, 20], parts: [F(ring(64, 64, 48, 26))], rule: "evenodd" },
    { id: "eclipse", name: "Eclipse", meaning: "Focus, night mode", pal: "ultra", light: [18, 96, 80, 30], parts: [F(crescent(58, 66, 48, 84, 50, 40))] },
    { id: "wave", name: "Wave", meaning: "Flow, sound", pal: "ocean", light: [-4, 84, 130, 44], parts: [S("M-6 82C18 38 42 38 64 64S108 92 134 46", 22)] },
    { id: "spark", name: "Spark", meaning: "AI, magic, new idea", pal: "candy", light: [64, 64, 62], parts: [F("M64 6C68 48 80 60 122 64C80 68 68 80 64 122C60 80 48 68 6 64C48 60 60 48 64 6Z")] },
    { id: "heart", name: "Heart", meaning: "Love, favourite", pal: "peach", light: [24, 30, 104, 110], parts: [F("M64 112C58 108 14 82 14 48C14 30 28 18 44 18C54 18 60 24 64 32C68 24 74 18 84 18C100 18 114 30 114 48C114 82 70 108 64 112Z")] },
    { id: "drop", name: "Drop", meaning: "Water, care, purity", pal: "ocean", light: [34, 36, 92, 116], parts: [F("M64 10C64 10 102 54 102 82A38 38 0 0 1 26 82C26 54 64 10 64 10Z")] },
    { id: "leaf", name: "Leaf", meaning: "Eco, natural", pal: "lime", light: [24, 104, 108, 20], parts: [F("M20 108C20 50 58 18 112 18C112 74 78 108 20 108Z")] },
    { id: "flame", name: "Flame", meaning: "Hot, trending", pal: "ember", light: [64, 120, 64, 6], parts: [F("M64 6C82 30 100 50 100 78A36 36 0 0 1 28 78C28 62 36 50 46 42C46 56 52 62 58 62C56 44 58 24 64 6Z")] },
    { id: "gem", name: "Gem", meaning: "Premium, value", pal: "ultra", light: [24, 30, 104, 110], parts: [F(rpoly([[34, 26], [94, 26], [118, 52], [64, 114], [10, 52]], 6))] },
    { id: "shield", name: "Shield", meaning: "Security, trust", pal: "aurora", light: [24, 20, 104, 112], parts: [F("M64 10L106 24V60C106 90 88 108 64 118C40 108 22 90 22 60V24Z")] },
    { id: "infinity", name: "Infinity", meaning: "Forever, unlimited", pal: "candy", light: [18, 64, 110, 64], parts: [S("M64 64C50 42 20 42 20 64S50 86 64 64S108 42 108 64S78 86 64 64Z", 16)] },
    { id: "plus", name: "Plus", meaning: "Add, health", pal: "mint", light: [24, 24, 104, 104], parts: [S("M64 24V104", 30), S("M24 64H104", 30)] },
    { id: "check", name: "Check", meaning: "Done, approved", pal: "lime", light: [24, 64, 106, 36], parts: [S("M26 66L52 92L104 36", 24)] },
    { id: "hexagon", name: "Hexagon", meaning: "Structure, crypto", pal: "gold", light: [20, 30, 108, 100], parts: [F(rpoly([[64, 8], [114, 36], [114, 92], [64, 120], [14, 92], [14, 36]], 10))] },
    { id: "delta", name: "Delta", meaning: "Change, difference", pal: "sunset", light: [64, 12, 64, 124], parts: [F(rpoly([[64, 14], [118, 110], [10, 110]], 12))] },
    { id: "swirl", name: "Swirl", meaning: "Creativity, focus", pal: "ultra", light: [64, 64, 62], parts: [S(spiral(64, 64, 2.6, 3, 16), 12)] },
    { id: "steps", name: "Steps", meaning: "Progress, levels", pal: "gold", light: [10, 120, 122, 8], parts: [F(rpoly([[8, 120], [8, 92], [36, 92], [36, 64], [64, 64], [64, 36], [92, 36], [92, 8], [134, 8], [134, 134], [8, 134]], 4))] },
    { id: "bars", name: "Bars", meaning: "Analytics, results", pal: "mint", light: [20, 120, 108, 10], parts: [F(rect(16, 70, 26, 58, 10)), F(rect(51, 44, 26, 84, 10)), F(rect(86, 16, 26, 112, 10))] },
    { id: "slice", name: "Slice", meaning: "Share, portion", pal: "sunset", light: [20, 20, 110, 110], parts: [F(sector(60, 68, 46, 0, 270)), F(sector(70, 58, 46, 270, 360))] },
    { id: "planet", name: "Planet", meaning: "Global, explore", pal: "aurora", light: [20, 30, 110, 100], parts: [F(circle(64, 64, 28)), S("M10 82C10 60 118 34 118 52S20 104 10 82Z", 7)] },
    { id: "cloud", name: "Cloud", meaning: "Storage, online", pal: "mint", light: [30, 30, 100, 110], parts: [F("M38 98A26 26 0 0 1 36 46A32 32 0 0 1 96 42A28 28 0 0 1 94 98Z")] },
    { id: "bubble", name: "Bubble", meaning: "Chat, community", pal: "candy", light: [22, 20, 108, 110], parts: [F("M64 16C94 16 116 34 116 60S94 104 64 104C56 104 50 103 44 101L20 112L26 90C18 82 12 72 12 60C12 34 34 16 64 16Z")] },
    { id: "pin", name: "Pin", meaning: "Location, place", pal: "ember", light: [30, 20, 100, 120], parts: [F("M64 8A40 40 0 0 1 104 48C104 78 64 120 64 120S24 78 24 48A40 40 0 0 1 64 8Z" + `M${64 - 14} 48A14 14 0 1 1 ${64 + 14} 48A14 14 0 1 1 ${64 - 14} 48Z`)], rule: "evenodd" },
    { id: "bookmark", name: "Bookmark", meaning: "Save, keep", pal: "peach", light: [30, 6, 100, 120], parts: [F(rpoly([[30, -6], [98, -6], [98, 118], [64, 92], [30, 118]], 6))] },
    { id: "arch", name: "Arch", meaning: "Gateway, opportunity", pal: "sunset", light: [18, 120, 110, 20], parts: [F("M18 134V62A46 46 0 0 1 110 62V134H86V64A22 22 0 0 0 42 64V134Z")] },
    { id: "cube", name: "Cube", meaning: "Product, 3D, build", pal: "ocean", light: [20, 30, 108, 110], parts: [F(rpoly([[64, 12], [110, 38], [64, 64], [18, 38]], 4)), F(rpoly([[16, 44], [60, 70], [60, 120], [16, 94]], 4)), F(rpoly([[112, 44], [68, 70], [68, 120], [112, 94]], 4))] },
    { id: "sync", name: "Sync", meaning: "Exchange, sync", pal: "aurora", light: [104, 16, 24, 112], parts: [S("M104 20C44 20 40 64 64 64S84 108 24 108", 22)] },
    { id: "forward", name: "Forward", meaning: "Fast, next", pal: "lime", light: [16, 64, 120, 64], parts: [S("M24 30L56 64L24 98", 18), S("M64 30L96 64L64 98", 18)] },
    { id: "rays", name: "Rays", meaning: "Announce, shine", pal: "gold", light: [64, 64, 96], parts: Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a); return S(`M${f(64 + c * 24)} ${f(64 + s * 24)}L${f(64 + c * 54)} ${f(64 + s * 54)}`, 14); }) },
    { id: "blob", name: "Blob", meaning: "Organic, friendly", pal: "peach", light: [20, 30, 110, 110], parts: [F("M70 12C96 14 118 34 114 62C110 88 98 112 68 114C40 116 14 100 14 70C14 40 42 10 70 12Z")] },
    { id: "bloom", name: "Bloom", meaning: "Grow, wellness", pal: "candy", light: [64, 64, 88], parts: [0, 90, 180, 270].map((r) => F(ellipse(64 + Math.cos((r * Math.PI) / 180) * 26, 64 + Math.sin((r * Math.PI) / 180) * 26, 26, 18, r))) },
    { id: "horizon", name: "Horizon", meaning: "Sunrise, outlook", pal: "sunset", light: [64, 34, 64, 120], parts: [F("M20 80A44 44 0 0 1 108 80Z"), S("M14 96H114", 8), S("M30 112H98", 8)] },
    { id: "peaks", name: "Peaks", meaning: "Adventure, outdoors", pal: "ocean", light: [40, 40, 100, 120], parts: [F(rpoly([[2, 116], [44, 48], [66, 82], [86, 38], [126, 116]], 6))] },
    { id: "pulse", name: "Pulse", meaning: "Health, live", pal: "ember", light: [-4, 70, 132, 70], parts: [S("M-6 70H32L46 36L62 100L76 52L86 70H134", 12)] },
    { id: "target", name: "Target", meaning: "Goal, focus", pal: "ember", light: [64, 64, 62], parts: [F(ring(64, 64, 54, 40)), F(ring(64, 64, 28, 16)), F(circle(64, 64, 7))], rule: "evenodd" },
    { id: "refresh", name: "Refresh", meaning: "Update, retry", pal: "mint", light: [30, 104, 100, 20], parts: [S("M100 70A38 38 0 1 1 86 34", 16), F(rpoly([[72, 18], [104, 22], [96, 52]], 5))] },
    { id: "comet", name: "Comet", meaning: "Fast, rising star", pal: "aurora", light: [92, 36, 4, 124], parts: [F(circle(90, 38, 22)), F("M74 24L-6 134L106 52Z")] },
    { id: "asterisk", name: "Asterisk", meaning: "Note, highlight", pal: "lime", light: [64, 64, 60], parts: [0, 60, 120].map((r) => { const a = (r * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return S(`M${f(64 - c * 46)} ${f(64 - s * 46)}L${f(64 + c * 46)} ${f(64 + s * 46)}`, 20); }) },
    { id: "cursor", name: "Cursor", meaning: "Click, interact", pal: "dodge", light: [24, 16, 100, 110], parts: [F(rpoly([[28, 14], [104, 58], [70, 68], [90, 106], [76, 114], [56, 76], [30, 96]], 5))] },
    { id: "crown", name: "Crown", meaning: "Best, premium", pal: "gold", light: [64, 20, 64, 120], parts: [F(rpoly([[14, 92], [20, 34], [44, 60], [64, 26], [84, 60], [108, 34], [114, 92]], 6)), F(rect(14, 100, 100, 16, 8))] },
    { id: "plane", name: "Send", meaning: "Send, deliver", pal: "ocean", light: [12, 62, 118, 14], parts: [F(rpoly([[8, 60], [120, 12], [86, 116], [62, 76]], 6))] },
  ];

  /* ---------- Rendering ---------- */
  const STYLES = [
    { id: "glass", label: "Glass" },
    { id: "grainy", label: "Grainy" },
    { id: "gradient", label: "Gradient" },
    { id: "pixel", label: "Pixel" },
  ];
  // bg: "tile" (rounded tile), "full" (full-bleed square), "none" (transparent, shape only)
  const ruleOf = (g) => g.rule || "nonzero";
  const shapeMarkup = (g, fill, stroke, extra = "") => g.parts.map((p) => p.w
    ? `<path d="${p.d}" fill="none" stroke="${stroke}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`
    : `<path d="${p.d}" fill="${fill}" fill-rule="${ruleOf(g)}"${extra}/>`).join("");

  function render(g, o = {}) {
    const style = o.style || "glass", bg = o.bg || "tile", size = o.size || 1024;
    const pal = (PAL[o.pal] || PAL[g.pal] || PALETTES[0]).c;
    if (style === "pixel") return pixel(g, pal, bg, size);
    const radial = g.light.length === 3;
    const [x1, y1, x2, y2] = g.light;
    const lightMode = style === "gradient";
    const tileFill = lightMode ? `url(#gt)` : style === "grainy" ? "#141414" : "#060608";
    let d = `<clipPath id="t">${bg === "full" ? `<rect width="1024" height="1024"/>` : `<rect x="48" y="48" width="928" height="928" rx="236"/>`}</clipPath>`;
    // light runs along a line [x1, y1, x2, y2], or out from a centre [cx, cy, r]
    const grad = (id, stops) => {
      const st2 = stops.map(([o2, c, a = 1]) => `<stop offset="${o2}" stop-color="${c}" stop-opacity="${a}"/>`).join("");
      return radial ? `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x1}" cy="${y1}" r="${x2}">${st2}</radialGradient>`
        : `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st2}</linearGradient>`;
    };
    if (lightMode) {
      d += grad("g", [[0, pal[0]], [0.18, pal[1]], [0.6, pal[2]], [1, pal[3]]]);
      // opaque pastel wash of the palette, so the tile reads clean on any page
      d += `<linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="${tint(pal[1], 0.9)}"/><stop offset="1" stop-color="${tint(pal[2], 0.8)}"/></linearGradient>`;
      d += `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>`;
    } else {
      // bright sharp edge -> saturated body -> deep -> fades into the dark
      d += grad("g", [[0, pal[0]], [0.07, pal[1]], [0.3, pal[2]], [0.58, pal[3], 0.6], [0.88, pal[3], 0]]);
      d += grad("e", [[0, "#ffffff", 0.95], [0.22, "#ffffff", 0.18], [0.5, "#ffffff", 0]]);
      d += `<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>`;
    }
    if (style === "grainy") {
      // fine fractal noise that eats into the shape's alpha: the dissolved, printed look
      // dissolve: compare the shape's alpha with noise, so bright cores stay solid and fading edges scatter
      d += `<filter id="grain" x="0" y="0" width="1024" height="1024" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
        `<feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="7" result="n"/>` +
        `<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.4 0 0 0 -0.7" result="na"/>` +
        `<feComposite in="SourceAlpha" in2="na" operator="arithmetic" k2="1" k3="-1" k4="0.3" result="d"/>` +
        `<feComponentTransfer in="d" result="m"><feFuncA type="linear" slope="7" intercept="-0.4"/></feComponentTransfer>` +
        `<feComposite in="SourceGraphic" in2="m" operator="in"/></filter>`;
      d += `<filter id="noise" filterUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/>` +
        `<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 -.18"/></filter>`;
    }
    if (bg !== "none" && !lightMode) {
      d += `<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".14"/></linearGradient>`;
    }
    let shape;
    if (lightMode) {
      shape = `<g opacity=".35" filter="url(#sh)" transform="translate(0 4)">${shapeMarkup(g, pal[2], pal[2])}</g>` +
        shapeMarkup(g, "url(#g)", "url(#g)") +
        `<g opacity=".5">${g.parts.filter((p) => !p.w).map((p) => `<path d="${p.d}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill-rule="${ruleOf(g)}"/>`).join("")}</g>`;
    } else {
      shape = `<g filter="url(#glow)" opacity=".95">${shapeMarkup(g, "url(#g)", "url(#g)")}</g>` +
        shapeMarkup(g, "url(#g)", "url(#g)") +
        g.parts.map((p) => p.w
          ? `<path d="${p.d}" fill="none" stroke="url(#e)" stroke-width="${f(p.w * 0.22)}" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="${p.d}" fill="none" stroke="url(#e)" stroke-width="1.6" fill-rule="${ruleOf(g)}"/>`).join("");
    }
    let b = "";
    const tile = bg === "full" ? `<rect width="1024" height="1024" fill="${tileFill}"/>` : `<rect x="48" y="48" width="928" height="928" rx="236" fill="${tileFill}"/>`;
    const inner = `<g transform="scale(8)">${shape}</g>`;
    if (bg === "none") b = style === "grainy" ? `<g filter="url(#grain)">${inner}</g>` : inner;
    else {
      b = `<g clip-path="url(#t)">${tile}` +
        (style === "grainy" ? `<g filter="url(#grain)">${inner}</g><rect width="1024" height="1024" filter="url(#noise)" opacity=".2"/>` : inner) +
        `</g>`;
      if (bg === "tile" && !lightMode) {
        b += `<rect x="49.5" y="49.5" width="925" height="925" rx="235" fill="none" stroke="url(#rim)" stroke-width="3"/>` +
          `<rect x="48" y="48" width="928" height="928" rx="236" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="1"/>`;
      }
      if (bg === "tile" && lightMode) b += `<rect x="49" y="49" width="926" height="926" rx="235" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="2"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024"><defs>${d}</defs>${b}</svg>`;
  }

  /* ---------- Pixel: 32 x 32 cells, gradient quantised with ordered (Bayer) dithering ---------- */
  const PXN = 32, PXC = 128 / PXN;
  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => (v + 0.5) / 16));
  const pxCache = new Map();
  let probe = null;
  function coverage(g) {
    if (pxCache.has(g.id)) return pxCache.get(g.id);
    if (!probe) probe = document.createElement("canvas").getContext("2d");
    const ctx = probe, paths = g.parts.map((p) => ({ p: new Path2D(p.d), w: p.w }));
    const radial = g.light.length === 3;
    const [x1, y1, x2, y2] = g.light, vx = x2 - x1, vy = y2 - y1, vl = vx * vx + vy * vy;
    const cells = [];
    for (let r = 0; r < PXN; r++) for (let c = 0; c < PXN; c++) {
      let hit = 0;
      for (let sy = 0; sy < 3; sy++) for (let sx = 0; sx < 3; sx++) {
        const x = c * PXC + (sx + 0.5) * PXC / 3, y = r * PXC + (sy + 0.5) * PXC / 3;
        if (paths.some(({ p, w }) => {
          if (!w) return ctx.isPointInPath(p, x, y, ruleOf(g));
          ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
          return ctx.isPointInStroke(p, x, y);
        })) hit++;
      }
      if (hit >= 4) {
        const x = (c + 0.5) * PXC, y = (r + 0.5) * PXC;
        const t = radial ? Math.hypot(x - x1, y - y1) / x2 : ((x - x1) * vx + (y - y1) * vy) / vl;
        cells.push([r, c, Math.max(0, Math.min(1, t))]);
      }
    }
    pxCache.set(g.id, cells);
    return cells;
  }
  function pixel(g, pal, bg, size) {
    const ramp = [pal[0], pal[1], pal[2], pal[3]];
    const inTile = (r, c) => {
      if (bg !== "tile") return true;
      const x = (c + 0.5) * PXC, y = (r + 0.5) * PXC, R = 29.5, lo = 6 + R, hi = 122 - R;
      if (x < 6 || x > 122 || y < 6 || y > 122) return false;
      const dx = x < lo ? lo - x : x > hi ? x - hi : 0, dy = y < lo ? lo - y : y > hi ? y - hi : 0;
      return dx * dx + dy * dy <= R * R;
    };
    const grid = Array.from({ length: PXN }, () => new Array(PXN).fill(null));
    if (bg !== "none") for (let r = 0; r < PXN; r++) for (let c = 0; c < PXN; c++) if (inTile(r, c)) grid[r][c] = (r + c) % 2 ? "#0c0c10" : "#0e0e12";
    for (const [r, c, t] of coverage(g)) {
      if (!inTile(r, c)) continue;
      const th = BAYER[r % 4][c % 4];
      // fade out past 80 % of the light vector, dithered into the background
      if (t > 0.62 && (t - 0.62) / 0.38 > th) continue;
      const pos = Math.min(2.999, t * 3.2), k = Math.floor(pos), frac = pos - k;
      grid[r][c] = ramp[Math.min(3, frac > th ? k + 1 : k)];
    }
    let b = "";
    for (let r = 0; r < PXN; r++) for (let c = 0; c < PXN;) {
      const col = grid[r][c];
      let e = c + 1;
      while (e < PXN && grid[r][e] === col) e++;
      if (col) b += `<rect x="${c * 32}" y="${r * 32}" width="${(e - c) * 32}" height="32" fill="${col}"/>`;
      c = e;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024" shape-rendering="crispEdges">${b}</svg>`;
  }

  /* ---------- The Graphics section ---------- */
  const view = $("#graphics");
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem("gl.gfx." + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("gl.gfx." + k, JSON.stringify(v)); } catch {} } };
  const st = { style: store.get("style", "glass"), pal: store.get("pal", "auto"), bg: store.get("bg", "tile"), q: "", sel: null, fmt: "png", size: 4096 };
  const uri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const palOf = (g) => (st.pal === "auto" ? g.pal : st.pal);
  // cards show a bitmap made once per look, loaded as they scroll into view
  const keyOf = (g) => `gx|${g.id}|${st.style}|${palOf(g)}|${st.bg}`;
  function loadCard(card) {
    const g = GRAPHICS.find((x) => x.id === card.dataset.g), k = keyOf(g);
    if (card.dataset.have === k) return;
    card.dataset.want = k;
    const look = { style: st.style, pal: palOf(g), bg: st.bg, size: 400 };
    GLRaster.bitmap(k, () => render(g, look), { alive: () => card.isConnected && card.dataset.want === k, smooth: look.style !== "pixel" }).then((url) => {
      if (!url || card.dataset.want !== k) return;
      const img = $("img", card);
      img.src = url;
      card.dataset.have = k;
    });
  }
  let io;
  const near = new Set(); // cards in or near the viewport
  // the big view keeps its own look for each graphic: editing one never touches the grid or the others
  let lb = null;
  const itemKey = (id) => "item." + id;
  const lbFor = (id) => { const g = GRAPHICS.find((x) => x.id === id); return Object.assign({ style: st.style, pal: palOf(g), bg: st.bg }, store.get(itemKey(id), null) || {}); };
  const saveLb = () => store.set(itemKey(st.sel), lb);
  const glyph = (ps) => `<svg class="g" viewBox="0 0 128 128" aria-hidden="true">${ps.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const G = { search: ["M20 56A36 36 0 1 0 92 56A36 36 0 1 0 20 56Z", "M83 83L108 108"], download: ["M64 18V80", "M38 56L64 82L90 56", "M24 108H104"], close: ["M36 36L92 92", "M92 36L36 92"] };

  let built = false;
  function build() {
    built = true;
    view.innerHTML = `
      <div class="gx-scroll">
        <header class="sec-head">
          <div class="eyebrow bz rise" style="--d:0"><span class="bz-in"><span class="eyebrow-mark"></span><span>Graphics</span><span class="eyebrow-sep"></span><span class="eyebrow-dim">${GRAPHICS.length} shapes</span></span></div>
          <h1 class="headline rise" style="--d:1">
            <span class="h-main">Shapes with <span class="h-chip" aria-hidden="true"><img alt="" src="${uri(render(GRAPHICS.find((g) => g.id === "bolt") || GRAPHICS[0], { style: "glass", pal: "ember", bg: "none", size: 160 }))}"></span> meaning.</span>
            <span class="h-sub">Four looks, one sharp light.</span>
          </h1>
        </header>
        <div class="gx-bar">
          <div class="seg gx-seg" data-gx="style" role="radiogroup" aria-label="Look"><span class="thumb"></span>${STYLES.map((s) => `<button data-v="${s.id}">${s.label}</button>`).join("")}</div>
          <div class="gx-pals" role="radiogroup" aria-label="Palette">
            <button class="gx-pal auto" data-pal="auto" title="Each graphic's own palette"><span>Auto</span></button>
            ${PALETTES.map((p) => `<button class="gx-pal" data-pal="${p.id}" title="${p.label}" aria-label="${p.label}" style="--a:${p.c[0]};--b:${p.c[1]};--c:${p.c[2]};--d:${p.c[3]}"></button>`).join("")}
          </div>
          <div class="seg gx-seg sm" data-gx="bg" role="radiogroup" aria-label="Background"><span class="thumb"></span><button data-v="tile">Tile</button><button data-v="full">Full</button><button data-v="none">Clear</button></div>
          <label class="gx-search"><span>${glyph(G.search)}</span><input type="search" placeholder="Search energy, growth, love…" aria-label="Search graphics" id="gxQ"></label>
        </div>
        <div class="gx-grid" id="gxGrid" role="list"></div>
        <p class="gx-empty" id="gxEmpty" hidden>No graphic matches that. Try “growth”, “fast” or “love”.</p>
      </div>
      <div class="gx-lb" id="gxLb" hidden></div>`;
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { near.add(e.target); loadCard(e.target); } else near.delete(e.target); }), { root: $(".gx-scroll", view), rootMargin: "600px 0px" });
    sync();
    renderGrid(true);
  }

  function list() {
    const q = st.q.trim().toLowerCase();
    return GRAPHICS.filter((g) => !q || g.name.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q) || g.id.includes(q));
  }
  function renderGrid(animate) {
    const items = list();
    $("#gxGrid").innerHTML = items.map((g, k) => `
      <button class="gx-card${animate ? " rise" : ""}" role="listitem" data-g="${g.id}" style="--d:${Math.min(k, 20)}">
        <span class="gx-art"><img alt="" draggable="false" onload="this.classList.add('on')"></span>
        <span class="gx-meta"><b>${esc(g.name)}</b><i>${esc(g.meaning)}</i></span>
      </button>`).join("");
    $("#gxEmpty").hidden = items.length > 0;
    view.dataset.look = st.style;
    $$(".gx-card", view).forEach((c) => io.observe(c));
  }
  function sync() {
    for (const key of ["style", "bg"]) {
      const seg = $(`[data-gx="${key}"]`, view);
      const btns = $$("button", seg), i = btns.findIndex((b) => b.dataset.v === st[key]);
      seg.style.setProperty("--n", btns.length);
      seg.style.setProperty("--i", Math.max(0, i));
      btns.forEach((b, k) => b.setAttribute("aria-checked", k === i));
    }
    $$("[data-pal]", view).forEach((b) => b.setAttribute("aria-pressed", b.dataset.pal === st.pal));
  }
  function setOpt(key, v) {
    if (st[key] === v) return;
    st[key] = v;
    store.set(key, v);
    sync();
    // re-observe: visible cards reload now, the rest when they scroll into view
    view.dataset.look = st.style;
    near.forEach((c) => c.isConnected ? loadCard(c) : near.delete(c));
  }

  /* ---------- Lightbox: big preview + export ---------- */
  const SIZES = [[1024, "1K"], [2048, "2K"], [4096, "4K"]];
  function openLightbox(id, from) {
    st.sel = id;
    lb = lbFor(id);
    const box = $("#gxLb");
    box.hidden = false;
    renderLightbox();
    requestAnimationFrame(() => box.classList.add("open"));
    const img = from && $("img", from), to = $(".gx-lb-art img", box);
    if (img && to && !reduce.matches) {
      const a = img.getBoundingClientRect(), b = to.getBoundingClientRect();
      to.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 560, easing: EASE });
    }
    history.replaceState(null, "", "#graphics/" + id);
  }
  function closeLightbox() {
    const box = $("#gxLb");
    if (!box || box.hidden) return;
    box.classList.remove("open");
    st.sel = null;
    setTimeout(() => { if (!st.sel) box.hidden = true; }, reduce.matches ? 0 : 320);
    history.replaceState(null, "", "#graphics");
  }
  function renderLightbox() {
    const g = GRAPHICS.find((x) => x.id === st.sel);
    if (!g) return;
    const box = $("#gxLb");
    const idx = GRAPHICS.indexOf(g);
    box.innerHTML = `
      <div class="gx-lb-scrim" data-close></div>
      <div class="gx-lb-card bz" role="dialog" aria-label="${esc(g.name)}"><div class="bz-in">
        <div class="gx-lb-art ${lb.bg === "none" ? "clear" : ""}" data-look="${lb.style}"><img src="${uri(render(g, { style: lb.style, pal: lb.pal, bg: lb.bg, size: 1024 }))}" alt="${esc(g.name)}"></div>
        <div class="gx-lb-side">
          <div class="gx-lb-h"><div><h2>${esc(g.name)}</h2><p>${esc(g.meaning)}${store.get(itemKey(g.id), null) ? ` · <button class="gx-reset" data-act="reset">Reset look</button>` : ""}</p></div><button class="gx-x" data-close aria-label="Close">${glyph(G.close)}</button></div>
          <div class="gx-label">Look</div>
          <div class="seg gx-seg full" data-lb="style"><span class="thumb"></span>${STYLES.map((s) => `<button data-v="${s.id}">${s.label}</button>`).join("")}</div>
          <div class="gx-label">Palette</div>
          <div class="gx-pals wrap">${PALETTES.map((p) => `<button class="gx-pal" data-lbpal="${p.id}" aria-pressed="${lb.pal === p.id}" title="${p.label}" style="--a:${p.c[0]};--b:${p.c[1]};--c:${p.c[2]};--d:${p.c[3]}"></button>`).join("")}</div>
          <div class="gx-label">Background</div>
          <div class="seg gx-seg full" data-lb="bg"><span class="thumb"></span><button data-v="tile">Tile</button><button data-v="full">Full</button><button data-v="none">Transparent</button></div>
          <div class="gx-label">Export</div>
          <div class="seg gx-seg full" data-lb="fmt"><span class="thumb"></span><button data-v="png">PNG</button><button data-v="svg">SVG</button></div>
          <div class="gx-sizes${st.fmt === "svg" ? " off" : ""}">${SIZES.map(([n, l]) => `<button data-size="${n}" aria-pressed="${st.size === n}"><b>${l}</b><span>${n} px</span></button>`).join("")}</div>
          <button class="gx-go" data-act="download">${glyph(G.download)}<span>Download ${st.fmt === "svg" ? "SVG" : `${SIZES.find(([n]) => n === st.size)[1]} PNG`}</span></button>
          <div class="gx-nav"><button data-step="-1" ${idx ? "" : "disabled"}>← ${esc(GRAPHICS[idx - 1]?.name || "")}</button><button data-step="1" ${idx < GRAPHICS.length - 1 ? "" : "disabled"}>${esc(GRAPHICS[idx + 1]?.name || "")} →</button></div>
        </div>
      </div></div>`;
    const vals = { style: lb.style, bg: lb.bg, fmt: st.fmt };
    $$("[data-lb]", box).forEach((seg) => {
      const btns = $$("button", seg), i = btns.findIndex((b) => b.dataset.v === vals[seg.dataset.lb]);
      seg.style.setProperty("--n", btns.length); seg.style.setProperty("--i", Math.max(0, i));
      btns.forEach((b, k) => b.setAttribute("aria-checked", k === i));
    });
  }
  async function download(btn) {
    const g = GRAPHICS.find((x) => x.id === st.sel);
    if (!g || btn.classList.contains("busy")) return;
    btn.classList.add("busy");
    const name = `${g.id}-${lb.style}-${lb.pal}`;
    try {
      let blob;
      if (st.fmt === "svg") blob = new Blob([render(g, { style: lb.style, pal: lb.pal, bg: lb.bg, size: 1024 })], { type: "image/svg+xml" });
      else {
        const img = new Image();
        img.src = uri(render(g, { style: lb.style, pal: lb.pal, bg: lb.bg, size: st.size }));
        await img.decode();
        const c = document.createElement("canvas");
        c.width = c.height = st.size;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = lb.style !== "pixel";
        x.drawImage(img, 0, 0, st.size, st.size);
        blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), "image/png"));
      }
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${name}${st.fmt === "png" ? "-" + st.size : ""}.${st.fmt}` });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      btn.classList.add("done");
      $("span", btn).textContent = "Downloaded";
      setTimeout(() => { btn.classList.remove("busy", "done"); renderLightbox(); }, 1400);
    } catch (err) {
      console.error(err);
      btn.classList.remove("busy");
      $("span", btn).textContent = "Export failed, try again";
    }
  }

  /* ---------- Events ---------- */
  view.addEventListener("click", (e) => {
    const t = e.target;
    const seg = t.closest("[data-gx] button");
    if (seg) { setOpt(seg.closest("[data-gx]").dataset.gx, seg.dataset.v); return; }
    const pal = t.closest("[data-pal]");
    if (pal) { setOpt("pal", pal.dataset.pal); return; }
    const card = t.closest(".gx-card");
    if (card) { openLightbox(card.dataset.g, card); return; }
    if (t.closest("[data-close]")) { closeLightbox(); return; }
    const lbs = t.closest("[data-lb] button");
    if (lbs) {
      const key = lbs.closest("[data-lb]").dataset.lb;
      if (key === "fmt") st.fmt = lbs.dataset.v; else { lb[key] = lbs.dataset.v; saveLb(); }
      renderLightbox();
      return;
    }
    const lp = t.closest("[data-lbpal]");
    if (lp) { lb.pal = lp.dataset.lbpal; saveLb(); renderLightbox(); return; }
    if (t.closest('[data-act="reset"]')) { store.set(itemKey(st.sel), null); lb = lbFor(st.sel); renderLightbox(); return; }
    const sz = t.closest("[data-size]");
    if (sz) { st.size = +sz.dataset.size; st.fmt = "png"; renderLightbox(); return; }
    const stp = t.closest("[data-step]");
    if (stp) { step(+stp.dataset.step); return; }
    const go = t.closest('[data-act="download"]');
    if (go) download(go);
  });
  function step(d) {
    const i = GRAPHICS.findIndex((g) => g.id === st.sel) + d;
    if (!GRAPHICS[i]) return;
    st.sel = GRAPHICS[i].id;
    lb = lbFor(st.sel);
    renderLightbox();
    history.replaceState(null, "", "#graphics/" + st.sel);
  }
  view.addEventListener("input", (e) => { if (e.target.id === "gxQ") { st.q = e.target.value; renderGrid(false); } });
  document.addEventListener("keydown", (e) => {
    if (window.GLSections?.current() !== "graphics") return;
    const typing = e.target.matches?.("input, textarea");
    if (e.key === "Escape") { e.stopImmediatePropagation(); if (st.sel) closeLightbox(); else GLSections.show("icons"); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); e.stopImmediatePropagation(); $("#gxQ")?.focus(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); e.stopImmediatePropagation(); $("#gxQ")?.focus(); return; }
    if (st.sel && !typing && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.stopImmediatePropagation();
      step(e.key === "ArrowRight" ? 1 : -1);
    }
  }, true);

  window.GLSections.register("graphics", {
    el: view,
    onShow: () => { if (!built) build(); },
    onHash: (rest) => { if (rest[0] && GRAPHICS.some((g) => g.id === rest[0])) openLightbox(rest[0]); },
  });
  window.GlossLineGraphics = { GRAPHICS, PALETTES, render };
})();

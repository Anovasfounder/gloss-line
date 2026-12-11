/* GlossLine renderer v1.0, a JavaScript port of glyph.py (§9).
   LOCKED: materials mirror the Python renderer 1:1. Add icons as JSON, never edit materials. */
(function () {
  const THEMES = {
    light: { back: ["#55555C", "#2E2E33", "#141417"], front: ["#FFFFFF", "#E9E9ED", "#C6C6CD"],
             mark: "#26262B", line: "#111114", edge: "#000000", edge_op: 0.10, bleed: 0.34 },
    dark:  { back: ["#B9B9C3", "#8E8E99", "#666670"], front: ["#FFFFFF", "#EDEDF2", "#CFCFD8"],
             mark: "#26262B", line: "#F5F5F7", edge: "#000000", edge_op: 0.12, bleed: 0.30 },
  };
  const ACCENT = ["#3D63FF", "#0A32F5", "#0526C4"];

  const paths = (ds, attrs) => {
    const a = Object.entries(attrs).map(([k, v]) => `${k.replace(/_/g, "-")}="${v}"`).join(" ");
    return ds.map((d) => `<path d="${d}" ${a}/>`).join("");
  };
  const lg = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">` +
    stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("") +
    `</linearGradient>`;

  function marks(icon, color) {
    let out = "";
    for (const m of icon.marks || []) {
      if (m.type === "fill") out += paths([m.d], { fill: color });
      else out += paths([m.d], { fill: "none", stroke: color, stroke_width: m.w || 8,
                                 stroke_linecap: "round", stroke_linejoin: "round" });
    }
    return out;
  }

  function wrap(defs, body, size = 128) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128">` +
           `<defs>${defs}</defs>${body}</svg>`;
  }

  function glass(icon, theme = "light", accent = false, size = 128) {
    const t = THEMES[theme];
    const back = icon.back || [], front = icon.front || [];
    const bc = Array.isArray(accent) ? accent : accent ? ACCENT : t.back;
    let d = lg("gb", [[0, bc[0], 1], [0.45, bc[1], 1], [1, bc[2], 1]], 0.35, 1);
    d += lg("gf", [[0, t.front[0], 1], [0.5, t.front[1], 1], [1, t.front[2], 1]], 0.2, 1);
    d += lg("sheen", [[0, "#FFFFFF", 0.26], [0.5, "#FFFFFF", 0.04], [1, "#FFFFFF", 0]]);
    d += lg("rimB", [[0, "#FFFFFF", 0.50], [0.4, "#FFFFFF", 0.08], [1, "#FFFFFF", 0.16]], 0.35, 1);
    d += lg("rimF", [[0, "#FFFFFF", 1], [0.55, "#FFFFFF", 0.35], [1, "#FFFFFF", 0.85]], 0.35, 1);
    const rule = icon.rule || "nonzero";
    if (back.length) d += `<clipPath id="cb">${paths(back, { clip_rule: rule })}</clipPath>`;
    if (front.length) d += `<clipPath id="cf">${paths(front, { clip_rule: rule })}</clipPath>`;
    d += '<filter id="blur" filterUnits="userSpaceOnUse" x="-32" y="-32" width="192" height="192">' +
         '<feGaussianBlur stdDeviation="5"/></filter>' +
         '<filter id="soft" filterUnits="userSpaceOnUse" x="-32" y="-32" width="192" height="192">' +
         '<feGaussianBlur stdDeviation="2.5"/></filter>';
    let b = "";
    if (back.length) {
      b += paths(back, { fill: "url(#gb)", fill_rule: rule });
      b += `<g clip-path="url(#cb)">${paths(back, { fill: "url(#sheen)", fill_rule: rule })}` +
           `${paths(back, { fill: "none", stroke: "url(#rimB)", stroke_width: 3 })}</g>`;
    }
    if (front.length) {
      if (back.length) {
        b += `<g clip-path="url(#cb)"><g transform="translate(0 2)" opacity="0.28">` +
             `<g filter="url(#soft)">${paths(front, { fill: "#000000", fill_rule: rule })}</g></g></g>`;
      }
      b += paths(front, { fill: "url(#gf)", fill_rule: rule });
      b += '<g clip-path="url(#cf)">';
      if (back.length) {
        b += `<g opacity="${t.bleed}"><g filter="url(#blur)">${paths(back, { fill: "url(#gb)", fill_rule: rule })}</g></g>`;
      }
      b += paths(front, { fill: "none", stroke: t.edge, stroke_opacity: t.edge_op, stroke_width: 4.5 });
      b += paths(front, { fill: "none", stroke: "url(#rimF)", stroke_width: 3 });
      b += "</g>";
    }
    b += marks(icon, front.length ? t.mark : "#FFFFFF");
    return wrap(d, b, size);
  }

  function line(icon, theme = "light", accent = false, size = 128) {
    const color = Array.isArray(accent) ? accent[1] : accent ? ACCENT[1] : THEMES[theme].line;
    let b = paths(icon.line || [], { fill: "none", stroke: color, stroke_width: 9,
                                     stroke_linecap: "round", stroke_linejoin: "round" });
    for (const dot of icon.line_fill || []) b += paths([dot], { fill: color });
    return wrap("", b, size);
  }

  /* React (JSX) component for the Line variant: stroke follows currentColor. */
  function lineJSX(icon) {
    const name = icon.name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase()) + "Icon";
    const ps = (icon.line || []).map((d) => `    <path d="${d}" />`);
    const fs = (icon.line_fill || []).map((d) => `    <path d="${d}" fill="currentColor" stroke="none" />`);
    return `export function ${name}({ size = 24, ...props }) {\n  return (\n` +
      `  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" stroke="currentColor"\n` +
      `    strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" {...props}>\n` +
      [...ps, ...fs].join("\n") + `\n  </svg>\n  );\n}\n`;
  }

  function spec(icon) {
    const { category, tags, ...rest } = icon;
    return JSON.stringify(rest, null, 2);
  }

  /* ============================================================
     Presets beyond Glass and Line. Every preset reads the SAME spec
     (back / front / marks / line / line_fill), so a new icon gets
     all of them for free. Never add per-icon data for a preset.
     ============================================================ */

  // Colour helpers shared by the presets
  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (r) => "#" + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
  const ramp = (accent) => (Array.isArray(accent) ? accent : accent ? ACCENT : null);
  // gradient with explicit stop list in objectBoundingBox units
  const grad = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
    stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("") +
    `</linearGradient>`;
  const blurF = (id, sd) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="-40" y="-40" width="208" height="208">` +
    `<feGaussianBlur stdDeviation="${sd}"/></filter>`;
  const markStrokes = (icon, attrs) => {
    let out = "";
    for (const m of icon.marks || []) {
      if (m.type === "fill") out += paths([m.d], { fill: attrs.color, ...(attrs.extra || {}) });
      else out += paths([m.d], { fill: "none", stroke: attrs.color, stroke_width: m.w || 8,
        stroke_linecap: "round", stroke_linejoin: "round", ...(attrs.extra || {}) });
    }
    return out;
  };

  /* ---------- Metal: polished chrome pane over brushed gunmetal ----------
     Horizon-line reflections, a machined bevel, a diagonal glint and
     engraved ink. Accent colours anodise the back mass. */
  const METAL = {
    light: { back: [[0, "#A3A9B3"], [0.36, "#4C515A"], [0.49, "#1E2126"], [0.52, "#2E323A"], [0.78, "#737983"], [1, "#2F333A"]],
             edge: 0.42 },
    dark:  { back: [[0, "#D2D6DD"], [0.36, "#7A808A"], [0.49, "#3C4048"], [0.52, "#4C515A"], [0.78, "#9BA1AB"], [1, "#565B64"]],
             edge: 0.5 },
    front: [[0, "#FFFFFF"], [0.28, "#E6E9ED"], [0.47, "#AEB4BE"], [0.5, "#7E8591"], [0.54, "#D6DAE0"], [0.82, "#F8F9FA"], [1, "#B3B8C1"]],
  };
  function metal(icon, theme = "light", accent = false, size = 128) {
    const T = METAL[theme] || METAL.light, r = ramp(accent);
    const back = icon.back || [], front = icon.front || [], rule = icon.rule || "nonzero";
    const backStops = r
      ? [[0, mix(r[0], "#FFFFFF", 0.55)], [0.36, r[1]], [0.49, mix(r[2], "#000000", 0.35)], [0.52, r[2]], [0.78, mix(r[0], "#FFFFFF", 0.2)], [1, r[2]]]
      : T.back;
    let d = grad("mb", backStops, 0, 0, 0.18, 1) + grad("mf", METAL.front, 0, 0, 0.12, 1);
    d += grad("bevel", [[0, "#FFFFFF", 0.95], [0.18, "#FFFFFF", 0.25], [0.55, "#FFFFFF", 0], [0.85, "#000000", 0.12], [1, "#000000", 0.38]]);
    d += grad("glint", [[0, "#FFFFFF", 0], [0.24, "#FFFFFF", 0], [0.3, "#FFFFFF", 0.7], [0.36, "#FFFFFF", 0], [1, "#FFFFFF", 0]], 0, 0, 1, 1);
    d += grad("brush", [[0, "#FFFFFF", 0.22], [0.5, "#FFFFFF", 0], [1, "#FFFFFF", 0.08]], 0, 0, 1, 0);
    if (back.length) d += `<clipPath id="cb">${paths(back, { clip_rule: rule })}</clipPath>`;
    if (front.length) d += `<clipPath id="cf">${paths(front, { clip_rule: rule })}</clipPath>`;
    d += blurF("soft", 2.2);
    // the chrome pane gets the sharp glint; the gunmetal back only a soft brushed sweep
    const plate = (ps, fill, clip, sheen) =>
      paths(ps, { fill, fill_rule: rule }) +
      `<g clip-path="url(#${clip})">${paths(ps, { fill: `url(#${sheen})`, fill_rule: rule })}` +
      `${paths(ps, { fill: "none", stroke: "url(#bevel)", stroke_width: 5 })}</g>` +
      paths(ps, { fill: "none", stroke: "#000000", stroke_opacity: T.edge, stroke_width: 1.1 });
    let b = "";
    if (back.length) b += plate(back, "url(#mb)", "cb", "brush");
    if (front.length) {
      if (back.length) {
        b += `<g clip-path="url(#cb)"><g transform="translate(0 2.5)" opacity="0.45">` +
             `<g filter="url(#soft)">${paths(front, { fill: "#000000", fill_rule: rule })}</g></g></g>`;
      }
      b += plate(front, "url(#mf)", "cf", "glint");
    }
    // engraved ink: a bright lip below, the cut on top
    const onGlass = front.length > 0;
    b += `<g transform="translate(0 1.3)">${markStrokes(icon, { color: "#FFFFFF", extra: { opacity: onGlass ? 0.9 : 0.35 } })}</g>`;
    b += markStrokes(icon, { color: onGlass ? "#23262C" : "#F4F6F8" });
    return wrap(d, b, size);
  }

  /* ---------- 3D: soft extruded clay, lit from the top left ----------
     Each layer is stacked into a solid side wall, then capped with a
     shaded face, an inner top highlight and a contact shadow. */
  const CLAY = {
    light: { back: ["#8A90A4", "#5C6276", "#3A3F50"], front: ["#FFFFFF", "#F3F4F7", "#D9DCE4"], frontSide: "#9097A8", ground: 0.24 },
    dark:  { back: ["#BCC1CE", "#8D93A4", "#646A7C"], front: ["#FFFFFF", "#F3F4F7", "#D9DCE4"], frontSide: "#8C93A4", ground: 0.5 },
  };
  const DEPTH = 8;
  function threeD(icon, theme = "light", accent = false, size = 128) {
    const T = CLAY[theme] || CLAY.light, r = ramp(accent);
    const back = icon.back || [], front = icon.front || [], rule = icon.rule || "nonzero";
    const bc = r ? [mix(r[0], "#FFFFFF", 0.12), r[1], r[2]] : T.back;
    const sideOf = (c) => mix(c, "#000000", 0.5);
    let d = grad("tb", [[0, bc[0]], [0.55, bc[1]], [1, bc[2]]], 0, 0, 0.3, 1);
    d += grad("tf", [[0, T.front[0]], [0.5, T.front[1]], [1, T.front[2]]], 0, 0, 0.3, 1);
    d += grad("tbs", [[0, mix(bc[1], "#000000", 0.3)], [1, sideOf(bc[2])]]);
    d += grad("tfs", [[0, mix(T.frontSide, "#FFFFFF", 0.1)], [1, mix(T.frontSide, "#000000", 0.3)]]);
    // a soft dome of light at the top left makes each face look inflated
    d += `<radialGradient id="puff" cx="0.32" cy="0.2" r="0.8"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/>` +
         `<stop offset="0.6" stop-color="#FFFFFF" stop-opacity="0.06"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`;
    if (back.length) d += `<clipPath id="cb">${paths(back, { clip_rule: rule })}</clipPath>`;
    if (front.length) d += `<clipPath id="cf">${paths(front, { clip_rule: rule })}</clipPath>`;
    d += blurF("hi", 1.8) + blurF("sh", 3) + blurF("gnd", 4.5);
    const all = [...back, ...front];
    const stack = (ps, fill) => {
      let s = "";
      for (let k = DEPTH; k >= 1; k--) s += `<g transform="translate(0 ${k})">${paths(ps, { fill, fill_rule: rule })}</g>`;
      return s;
    };
    const face = (ps, fill, clip, hiOp) =>
      paths(ps, { fill, fill_rule: rule }) +
      `<g clip-path="url(#${clip})">` +
      paths(ps, { fill: "url(#puff)", fill_rule: rule }) +
      `<g transform="translate(0 3.5)" opacity="${hiOp}" filter="url(#hi)">${paths(ps, { fill: "none", stroke: "#FFFFFF", stroke_width: 5 })}</g>` +
      `<g transform="translate(0 -4.5)" opacity="0.24" filter="url(#sh)">${paths(ps, { fill: "none", stroke: "#000000", stroke_width: 8 })}</g>` +
      `</g>`;
    let b = `<g transform="translate(0 ${DEPTH + 4})" opacity="${T.ground}" filter="url(#gnd)">${paths(all, { fill: "#000000", fill_rule: rule })}</g>`;
    if (back.length) b += stack(back, "url(#tbs)") + face(back, "url(#tb)", "cb", 0.55);
    if (front.length) {
      if (back.length) {
        b += `<g clip-path="url(#cb)"><g transform="translate(1 4)" opacity="0.32" filter="url(#sh)">` +
             `${paths(front, { fill: "#000000", fill_rule: rule })}</g></g>`;
      }
      b += stack(front, "url(#tfs)") + face(front, "url(#tf)", "cf", 0.95);
    }
    // debossed ink: a light lip below the groove
    const onFace = front.length > 0;
    b += `<g transform="translate(0 1.4)">${markStrokes(icon, { color: "#FFFFFF", extra: { opacity: onFace ? 0.95 : 0.3 } })}</g>`;
    b += markStrokes(icon, { color: onFace ? (r ? mix(r[2], "#000000", 0.15) : "#434857") : "#FFFFFF" });
    // shrink a touch so the side wall and ground shadow stay in the safe area
    return wrap(d, `<g transform="translate(64 60) scale(0.9) translate(-64 -64)">${b}</g>`, size);
  }

  /* ---------- Glow: neon tubes built from the Line twin ----------
     Wide halo, tight bloom, the coloured tube and a white-hot core. */
  const NEON = ["#22D3EE", "#6366F1", "#C026D3"];
  function glow(icon, theme = "light", accent = false, size = 128) {
    const r = ramp(accent);
    const dark = theme === "dark";
    const stops = r ? [[0, mix(r[0], "#FFFFFF", 0.1)], [1, r[1]]] : [[0, NEON[0]], [0.5, NEON[1]], [1, NEON[2]]];
    let d = `<linearGradient id="ng" gradientUnits="userSpaceOnUse" x1="18" y1="16" x2="110" y2="112">` +
      stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("") + `</linearGradient>`;
    d += blurF("halo", 7) + blurF("bloom", 2.4);
    const strokes = (w, stroke, extra = {}) =>
      paths(icon.line || [], { fill: "none", stroke, stroke_width: w, stroke_linecap: "round", stroke_linejoin: "round", ...extra });
    const dots = (fill, extra = {}) => paths(icon.line_fill || [], { fill, ...extra });
    const core = dark ? "#FFFFFF" : mix(r ? r[0] : NEON[0], "#FFFFFF", 0.6);
    let b = `<g filter="url(#halo)" opacity="${dark ? 0.95 : 0.7}">${strokes(13, "url(#ng)")}${dots("url(#ng)")}</g>`;
    b += `<g filter="url(#bloom)" opacity="0.9">${strokes(10, "url(#ng)")}${dots("url(#ng)")}</g>`;
    b += strokes(9, "url(#ng)") + dots("url(#ng)");
    b += strokes(dark ? 3.2 : 2.4, core, { stroke_opacity: dark ? 0.92 : 0.8 });
    // dot cores: spec dots are circles written "M x y A r r ...", so the centre is (x + r, y)
    for (const dot of icon.line_fill || []) {
      const m = /^M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*A\s*([\d.]+)/.exec(dot);
      if (m) b += `<circle cx="${+m[1] + +m[3]}" cy="${m[2]}" r="${(+m[3] * 0.42).toFixed(2)}" fill="${core}" fill-opacity="0.9"/>`;
    }
    return wrap(d, b, size);
  }

  /* ---------- Pixel: the glass layers sampled onto a 20 x 20 grid ----------
     Outline, flat fills, a highlight row and a shadow row, like hand-made
     pixel art. Needs a browser canvas (Path2D) to sample the shapes. */
  const PX = 20, CELL = 128 / PX, SAMPLES = 5;
  const PIXEL = {
    light: { outline: "#0E0E11", back: ["#73737C", "#3C3C43", "#1F1F24"], front: ["#FFFFFF", "#E6E6EB", "#BDBDC6"], ink: "#202025" },
    dark:  { outline: "#0E0E11", back: ["#D6D6DE", "#9E9EA9", "#6E6E79"], front: ["#FFFFFF", "#ECECF1", "#C4C4CD"], ink: "#202025" },
  };
  const gridCache = new Map();
  let probe = null;
  function pixelGrid(icon) {
    const key = icon.name + "|" + (icon.back || []).length + "|" + (icon.front || []).length + "|" + (icon.marks || []).length;
    if (gridCache.has(key)) return gridCache.get(key);
    if (!probe) probe = document.createElement("canvas").getContext("2d");
    const ctx = probe, rule = icon.rule || "nonzero";
    let back = (icon.back || []).map((p) => new Path2D(p));
    const front = (icon.front || []).map((p) => new Path2D(p));
    let lineBody = null;
    if (!back.length && !front.length) lineBody = (icon.line || []).map((p) => new Path2D(p));
    // Round dots ("M x y A r ...") snap to whole cells; every other mark is sampled
    const DOT = /^M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*A\s*([\d.]+)/;
    const dots = [], marks = [];
    for (const m of icon.marks || []) {
      if (m.type !== "fill") { marks.push({ p: new Path2D(m.d), fill: false, w: m.w || 8 }); continue; }
      for (const sub of m.d.split(/(?=M)/)) {
        const dm = DOT.exec(sub.trim());
        if (dm) dots.push({ cx: +dm[1] + +dm[3], cy: +dm[2], r: +dm[3] });
        else marks.push({ p: new Path2D(sub), fill: true });
      }
    }
    const inFill = (ps, x, y) => ps.some((p) => ctx.isPointInPath(p, x, y, rule));
    const inMark = (x, y) => marks.some((m) => {
      if (m.fill) return ctx.isPointInPath(m.p, x, y);
      // pixel art draws detail one cell thick, so the ink keeps its gaps
      ctx.lineWidth = Math.min(m.w, CELL * 0.9); ctx.lineCap = "round"; ctx.lineJoin = "round";
      return ctx.isPointInStroke(m.p, x, y);
    });
    const inLine = (x, y) => {
      ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.lineJoin = "round";
      return lineBody.some((p) => ctx.isPointInStroke(p, x, y));
    };
    // 0 empty, 1 back, 2 front, 3 ink
    const g = Array.from({ length: PX }, () => new Uint8Array(PX));
    const n = SAMPLES * SAMPLES;
    for (let row = 0; row < PX; row++) for (let col = 0; col < PX; col++) {
      let cb = 0, cf = 0, cm = 0;
      for (let sy = 0; sy < SAMPLES; sy++) for (let sx = 0; sx < SAMPLES; sx++) {
        const x = col * CELL + (sx + 0.5) * CELL / SAMPLES, y = row * CELL + (sy + 0.5) * CELL / SAMPLES;
        const f = front.length && inFill(front, x, y);
        if (f) cf++;
        else if (lineBody ? inLine(x, y) : back.length && inFill(back, x, y)) cb++;
        if (marks.length && inMark(x, y)) cm++;
      }
      const body = cf + cb;
      let v = 0;
      if (body / n >= 0.4) v = cf >= cb ? 2 : 1;
      if (v && cm / n >= 0.28) v = 3;
      g[row][col] = v;
    }
    // Square the corners: sampled round corners come out as 2-3 step staircases,
    // but pixel art rounds with a single notch. Fill an empty cell when both
    // orthogonal neighbours and the diagonal between them are the same layer.
    const lay = (row, col) => {
      if (row < 0 || col < 0 || row >= PX || col >= PX) return 0;
      const v = g[row][col];
      return v === 3 ? (front.length ? 2 : 1) : v;
    };
    const fills = [];
    for (let row = 0; row < PX; row++) for (let col = 0; col < PX; col++) {
      if (g[row][col]) continue;
      for (const [dy, dx] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
        const a = lay(row + dy, col), b = lay(row, col + dx), c = lay(row + dy, col + dx);
        if (a && a === b && b === c) { fills.push([row, col, a]); break; }
      }
    }
    for (const [row, col, v] of fills) g[row][col] = v;
    for (const { cx, cy, r } of dots) {
      const k = Math.max(1, Math.floor((2 * r) / CELL));
      const c0 = Math.round(cx / CELL - k / 2), r0 = Math.round(cy / CELL - k / 2);
      for (let row = r0; row < r0 + k; row++) for (let col = c0; col < c0 + k; col++) {
        if (row >= 0 && col >= 0 && row < PX && col < PX && g[row][col]) g[row][col] = 3;
      }
    }
    const out = { g, inkOnFront: front.length > 0 };
    gridCache.set(key, out);
    return out;
  }
  function pixel(icon, theme = "light", accent = false, size = 128) {
    const T = PIXEL[theme] || PIXEL.light, r = ramp(accent);
    const backC = r ? [mix(r[0], "#FFFFFF", 0.25), r[1], mix(r[2], "#000000", 0.2)] : T.back;
    const { g, inkOnFront } = pixelGrid(icon);
    const at = (row, col) => (row < 0 || col < 0 || row >= PX || col >= PX ? 0 : g[row][col]);
    const layer = (v) => (v === 3 ? (inkOnFront ? 2 : 1) : v); // ink sits on the layer it was drawn on
    const colour = Array.from({ length: PX }, () => new Array(PX).fill(null));
    for (let row = 0; row < PX; row++) for (let col = 0; col < PX; col++) {
      const v = g[row][col];
      if (!v) {
        // 4-neighbour outline around the whole silhouette
        if (at(row - 1, col) || at(row + 1, col) || at(row, col - 1) || at(row, col + 1)) colour[row][col] = T.outline;
        continue;
      }
      if (v === 3) { colour[row][col] = inkOnFront ? T.ink : "#FFFFFF"; continue; }
      const L = layer(v), C = L === 2 ? T.front : backC;
      // A back cell touching the front becomes the seam between the two panes, but only
      // where the back is at least two cells deep: one-cell gaps inside detailed shapes
      // (logo counters, thin slots) keep the back colour instead of filling in black.
      if (L === 1) {
        const seam = [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([dy, dx]) =>
          layer(at(row + dy, col + dx)) === 2 && layer(at(row - dy, col - dx)) === 1);
        if (seam) { colour[row][col] = T.outline; continue; }
      }
      // Shade only regions at least two cells tall; one-cell strokes stay flat
      const up = layer(at(row - 1, col)), down = layer(at(row + 1, col));
      colour[row][col] = up !== L && down === L ? C[0] : down !== L && up === L ? C[2] : C[1];
    }
    let b = "";
    for (let row = 0; row < PX; row++) {
      for (let col = 0; col < PX;) {
        const c = colour[row][col];
        let end = col + 1;
        while (end < PX && colour[row][end] === c) end++;
        if (c) b += `<rect x="${col * CELL}" y="${row * CELL}" width="${(end - col) * CELL}" height="${CELL}" fill="${c}"/>`;
        col = end;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" shape-rendering="crispEdges">${b}</svg>`;
  }

  /* ---------- Original: the brand's own logo, flat ----------
     Brand icons only (specs with a `brand` field). Mono is black on light and
     white on dark; "brand" paints the official colour. Other icons fall back to Glass. */
  const lum = (h) => { const [r, g, b] = hex(h).map((v) => v / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  function original(icon, theme = "light", accent = false, size = 128) {
    if (!icon.brand) return glass(icon, theme, accent, size);
    const mono = THEMES[theme].line;
    let fill = accent === "brand" ? icon.brand.hex : Array.isArray(accent) ? accent[1] : accent ? ACCENT[1] : mono;
    // keep near-black logos visible on dark, and near-white ones on light
    if (theme === "dark" && lum(fill) < 0.12) fill = mono;
    if (theme === "light" && lum(fill) > 0.92) fill = mono;
    return wrap("", paths([icon.brand.d], { fill }), size);
  }

  /* The preset registry. The home screen, sheet pickers, keyboard shortcut and
     ZIP export all read this list. `native` names what "no colour" looks like. */
  const styles = [
    {
      id: "glass", label: "Glass", render: glass, previewMin: 48, native: "Mono",
      blurb: "Frosted pane over a glossy solid",
      hint: "Glass is built for 48 px and up. Below that, switch to Line. Glass SVGs use filters, so place them with <img>.",
    },
    {
      id: "line", label: "Line", render: line, previewMin: 0, react: lineJSX, native: "Mono",
      blurb: "One weight, round ends",
      hint: "Line works at any size and is safe to paste inline. The React export follows currentColor.",
    },
    {
      id: "metal", label: "Metal", render: metal, previewMin: 48, native: "Chrome",
      blurb: "Polished chrome on gunmetal",
      hint: "Metal is built for 48 px and up. Colours anodise the back plate. The SVG uses gradients and a blur, so place it with <img>.",
    },
    {
      id: "3d", label: "3D", render: threeD, previewMin: 48, native: "Clay",
      blurb: "Soft extruded clay",
      hint: "3D is built for 48 px and up, on light or dark. Colours tint the back block. The SVG uses blurs, so place it with <img>.",
    },
    {
      id: "glow", label: "Glow", render: glow, previewMin: 32, native: "Neon",
      blurb: "Neon tubes with a hot core",
      hint: "Glow reads best on dark backgrounds at 32 px and up. Pick a colour to retint the tube. The halo uses blurs, so place it with <img>.",
    },
    {
      id: "pixel", label: "Pixel", render: pixel, previewMin: 0, native: "Mono",
      blurb: "A 20 × 20 grid, hand-shaded",
      hint: "Pixel sits on a 20 × 20 grid. Export at multiples of 20 (40, 80, 160, 320…) so every pixel stays square. The SVG is plain rectangles, safe to paste inline.",
    },
    {
      // brandOnly: offered only in the Brands folder, never as a home preset
      id: "original", label: "Original", render: original, previewMin: 0, native: "Black & white", brandOnly: true,
      blurb: "The logo as the brand draws it",
      hint: "Original is the brand's own logo, flat. Pick Brand colour for the official hue or Black & white for mono. Logos are trademarks of their owners; follow each brand's guidelines.",
    },
  ];
  const styleById = new Map(styles.map((style) => [style.id, style]));
  const getStyle = (id) => styleById.get(id) || styles[0];

  window.GlossLine = { THEMES, ACCENT, glass, line, metal, threeD, glow, pixel, original, lineJSX, spec, styles, getStyle,
    render: (icon, o = {}) => getStyle(o.style).render(icon, o.theme || "light", o.accent || false, o.size || 128) };
})();

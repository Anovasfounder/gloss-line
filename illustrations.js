/* GlossLine Illustrations · 50 metal illustrations from Japanese culture, drawn in 2.5D.
   An illustration is { id, name, jp, meaning, cat, rot?, parts } on a 256 grid. Each part is a
   path extruded toward the viewer: { d, m, z, at, ... }
     m   material: m main metal · s second metal · a lacquer accent · d dark · w pearl
                   e enamel in colour c · g lit LED / neon in colour c · u unlit LED in colour c
     z   depth of the part, at: where its back sits (0 = the back plane)
     w   stroke width (the part is a stroke, not a fill) · eo: even-odd holes · op: opacity
     dir "h" turns the metal bands sideways (cylinders) · x, y, r, k, o, fx: move, rotate,
         scale (about o) and mirror (fx) the part
   Finishes: Chrome, Gold, Holo (lit SVG metal with a specular bevel light), Voxel (cubes) and
   Halftone (dots), each at one of four angles: Flat, Left, Right, Top. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.32,.72,0,1)", SPRING = "cubic-bezier(.34,1.4,.64,1)";
  const NS = "http://www.w3.org/2000/svg";

  /* ---------- Colour ---------- */
  const f = (n) => +(+n).toFixed(2);
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hex = (a) => "#" + a.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
  const tint = (h, t) => hex(rgb(h).map((x) => x + (255 - x) * t));
  const shade = (h, t) => hex(rgb(h).map((x) => x * (1 - t)));
  const lumOf = (h) => { const [r, g, b] = rgb(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

  /* ---------- Shapes (SVG path data on the 256 grid) ---------- */
  const s2 = (p) => `${f(p[0])} ${f(p[1])}`;
  const pt = (cx, cy, r, deg) => [cx + Math.cos((deg * Math.PI) / 180) * r, cy + Math.sin((deg * Math.PI) / 180) * r];
  const R = (x, y, w, h, r = 0) => {
    r = Math.min(r, w / 2, h / 2);
    if (!r) return `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
    return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
  };
  const E = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`;
  const C = (cx, cy, r) => E(cx, cy, r, r);
  // ring: outer circle plus an inner circle wound the other way, so it is a hole under nonzero
  const ring = (cx, cy, R1, r) => C(cx, cy, R1) + `M${f(cx - r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 1 ${f(cx + r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 1 ${f(cx - r)} ${f(cy)}Z`;
  function rpoly(pts, r = 6) {
    const n = pts.length;
    let d = "";
    for (let i = 0; i < n; i++) {
      const p = pts[(i - 1 + n) % n], c = pts[i], q = pts[(i + 1) % n];
      const l1 = Math.hypot(c[0] - p[0], c[1] - p[1]), l2 = Math.hypot(q[0] - c[0], q[1] - c[1]);
      const k = Math.min(r, l1 / 2, l2 / 2);
      const a = [c[0] + ((p[0] - c[0]) / l1) * k, c[1] + ((p[1] - c[1]) / l1) * k];
      const b = [c[0] + ((q[0] - c[0]) / l2) * k, c[1] + ((q[1] - c[1]) / l2) * k];
      d += `${i ? "L" : "M"}${s2(a)}Q${s2(c)} ${s2(b)}`;
    }
    return d + "Z";
  }
  const P = (pts, r = 0) => (r ? rpoly(pts, r) : "M" + pts.map(s2).join("L") + "Z");
  function star(cx, cy, Ro, ri, n, rot = -90, round = 3) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) pts.push(pt(cx, cy, i % 2 ? ri : Ro, rot + (i * 180) / n));
    return rpoly(pts, round);
  }
  // annular sector between radii r and Ro, angles a0 → a1 (degrees, clockwise on screen)
  const sector = (cx, cy, Ro, r, a0, a1) => {
    const lg = a1 - a0 > 180 ? 1 : 0;
    return `M${s2(pt(cx, cy, Ro, a0))}A${Ro} ${Ro} 0 ${lg} 1 ${s2(pt(cx, cy, Ro, a1))}L${s2(pt(cx, cy, r, a1))}A${r} ${r} 0 ${lg} 0 ${s2(pt(cx, cy, r, a0))}Z`;
  };
  // one cherry-blossom petal pointing along angle a, with the notch at its tip
  function petal(cx, cy, Rr, a) {
    const tl = pt(cx, cy, Rr, a - 11), tr = pt(cx, cy, Rr, a + 11), n = pt(cx, cy, Rr * 0.83, a);
    return `M${f(cx)} ${f(cy)}C${s2(pt(cx, cy, Rr * 0.45, a - 40))} ${s2(pt(cx, cy, Rr * 1.02, a - 27))} ${s2(tl)}L${s2(n)}L${s2(tr)}C${s2(pt(cx, cy, Rr * 1.02, a + 27))} ${s2(pt(cx, cy, Rr * 0.45, a + 40))} ${f(cx)} ${f(cy)}Z`;
  }
  const sakura = (cx, cy, Rr, rot = -90) => [0, 1, 2, 3, 4].map((i) => petal(cx, cy, Rr, rot + i * 72)).join("");
  // a tomoe comma: round head at angle a, tail spiralling outward clockwise and tapering to a point
  function tomoe(cx, cy, Rr, a) {
    const hr = Rr * 0.3, hd = Rr * 0.42, N = 40, o = [], n = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N, th = a + 118 * s;
      o.push(pt(cx, cy, Rr * (0.72 + 0.27 * s ** 0.7), th));
      n.push(pt(cx, cy, Rr * (0.12 + 0.87 * s ** 0.62), th));
    }
    return "M" + o.map(s2).join("L") + "L" + n.reverse().map(s2).join("L") + `A${f(hr)} ${f(hr)} 0 0 1 ${s2(o[0])}Z`;
  }
  const tomoe3 = (cx, cy, Rr) => [0, 120, 240].map((a) => tomoe(cx, cy, Rr, a - 90)).join("");
  // dot-matrix: rows of "#" (lit) and "." (off) → { on, off } circle paths
  function dots(rows, x0, y0, pitch, rad) {
    let on = "", off = "";
    rows.forEach((row, r) => [...row].forEach((ch, c) => {
      const d = C(x0 + c * pitch + pitch / 2, y0 + r * pitch + pitch / 2, rad);
      if (ch === "#") on += d; else off += d;
    }));
    return { on, off };
  }
  const circles = (list, r) => list.map(([x, y]) => C(x, y, r)).join("");

  const q = (d, m = "m", z = 8, at = 0, o) => Object.assign({ d, m, z, at }, o);

  /* ---------- Reusable pieces ---------- */
  // LED tile like a street sign: pearl housing, lacquer corner bumpers, dark screen, glyph in dots
  function ledTile(x, y, s, rows, c, at = 0) {
    const t = s * 0.11, L = s * 0.34, m = s * 0.12;
    const out = [q(R(x, y, s, s, s * 0.2), "w", 16, at)];
    for (const [cx, sx] of [[x, 1], [x + s, -1]]) for (const [cy, sy] of [[y, 1], [y + s, -1]]) {
      out.push(q(rpoly([[cx - sx * 3, cy + sy * L], [cx - sx * 3, cy - sy * 3], [cx + sx * L, cy - sy * 3], [cx + sx * L, cy + sy * t], [cx + sx * t, cy + sy * t], [cx + sx * t, cy + sy * L]], t * 0.7), "a", 18, at - 1));
    }
    out.push(q(R(x + m, y + m, s - 2 * m, s - 2 * m, s * 0.08), "d", 1.5, at + 16));
    const n = rows.length, inner = s - 2 * m, pitch = inner / (n + 1);
    const dd = dots(rows, x + m + pitch / 2, y + m + pitch / 2, pitch, pitch * 0.36);
    out.push(q(dd.off, "u", 0, at + 17.5, { c }), q(dd.on, "g", 0, at + 17.5, { c }));
    return out;
  }
  const hseg = (x, y, len) => P([[x, y], [x + 6, y - 6], [x + len - 6, y - 6], [x + len, y], [x + len - 6, y + 6], [x + 6, y + 6]]);
  const vseg = (x, y, len) => P([[x, y], [x + 6, y + 6], [x + 6, y + len - 6], [x, y + len], [x - 6, y + len - 6], [x - 6, y + 6]]);
  const visor = (x, y, rr, t) => `M${x - rr} ${y}Q${x - rr} ${y - rr * 0.85} ${x} ${y - rr * 0.85}Q${x + rr} ${y - rr * 0.85} ${x + rr} ${y}L${x + rr - t} ${y}Q${x + rr - t} ${y - rr * 0.85 + t} ${x} ${y - rr * 0.85 + t}Q${x - rr + t} ${y - rr * 0.85 + t} ${x - rr + t} ${y}Z`;
  const cloud = (x, y) => C(x, y, 13) + C(x + 18, y - 8, 16) + C(x + 38, y, 13) + R(x - 13, y, 64, 13, 6.5);

  /* ---------- Bitmaps for the LED pieces ---------- */
  const YAMA = ["..............", "..............", "......##......", "......##......", "......##......", "..##..##..##..", "..##..##..##..", "..##..##..##..", "..##..##..##..", "..##..##..##..", "..##########..", "..##########..", "..............", ".............."];
  const NICHI = ["..............", "...########...", "...########...", "...##....##...", "...##....##...", "...##....##...", "...########...", "...########...", "...##....##...", "...##....##...", "...##....##...", "...########...", "...########...", ".............."];
  const HON = ["......##......", "......##......", ".############.", ".############.", ".....####.....", "....######....", "...##.##.##...", "..##..##..##..", ".##...##...##.", "#.....##.....#", "...########...", "......##......", "......##......", ".............."];
  const KANA = [
    [".#####.", ".......", "#######", "......#", ".....#.", "...##..", "###...."], // ラ
    ["...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."], // ー (vertical)
    [".....#.", ".....#.", ".#..#..", "..##...", "..##...", ".#..#..", "#......"], // メ
    ["#......", ".#....#", "......#", ".....#.", "....#..", "..##...", "##....."], // ン
  ];
  const HEART = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];

  /* ---------- Koi: a curved body from a sampled spine ---------- */
  function koi() {
    const A = [82, 66], B = [214, 86], Cc = [156, 208];
    const at = (t) => [0, 1].map((k) => (1 - t) ** 2 * A[k] + 2 * (1 - t) * t * B[k] + t * t * Cc[k]);
    const dv = (t) => { const d = [0, 1].map((k) => 2 * (1 - t) * (B[k] - A[k]) + 2 * t * (Cc[k] - B[k])), l = Math.hypot(...d); return [d[0] / l, d[1] / l]; };
    const wid = (t) => (t < 0.16 ? 25 + 5 * (t / 0.16) : 30 * (1 - (t - 0.16) / 0.84) ** 0.9 + 4);
    const L = [], Rr = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, p = at(t), u = dv(t), n = [-u[1], u[0]], w = wid(t);
      L.push([p[0] + n[0] * w, p[1] + n[1] * w]);
      Rr.push([p[0] - n[0] * w, p[1] - n[1] * w]);
    }
    const u0 = dv(0), nose = [A[0] - u0[0] * 18, A[1] - u0[1] * 18];
    const body = rpoly([nose, ...L, ...Rr.reverse()], 7);
    const T = at(1), uT = dv(1), nT = [-uT[1], uT[0]];
    const tail = rpoly([[T[0] - uT[0] * 6, T[1] - uT[1] * 6], [T[0] + uT[0] * 36 + nT[0] * 28, T[1] + uT[1] * 36 + nT[1] * 28], [T[0] + uT[0] * 18, T[1] + uT[1] * 18], [T[0] + uT[0] * 36 - nT[0] * 28, T[1] + uT[1] * 36 - nT[1] * 28]], 4);
    const fin = (t, side) => {
      const p = at(t), u = dv(t), n = [-u[1] * side, u[0] * side], w = wid(t) - 4;
      return rpoly([[p[0] + n[0] * w - u[0] * 6, p[1] + n[1] * w - u[1] * 6], [p[0] + n[0] * (w + 30) + u[0] * 10, p[1] + n[1] * (w + 30) + u[1] * 10], [p[0] + n[0] * w + u[0] * 22, p[1] + n[1] * w + u[1] * 22]], 5);
    };
    const off = (t, k) => { const p = at(t), u = dv(t); return [p[0] - u[1] * k, p[1] + u[0] * k]; };
    const spots = C(...off(0.12, 6), 14) + C(...off(0.4, -8), 16) + C(...off(0.66, 4), 9);
    const eyes = C(...off(0.05, 13), 3.6) + C(...off(0.05, -13), 3.6);
    return [
      q(tail, "w", 6, 2, { op: 0.92 }),
      q(fin(0.3, 1) + fin(0.3, -1), "w", 5, 3, { op: 0.92 }),
      q(body, "w", 16, 0),
      q(spots, "a", 1.5, 16),
      q(eyes, "d", 1, 16),
    ];
  }

  /* ---------- The 50 illustrations ---------- */
  const ILL = [
    // ── Blades & armour
    { id: "katana", name: "Katana", jp: "刀", meaning: "Honour, precision, focus", cat: "blades", rot: -35, parts: [
      q(R(20, 117, 10, 22, 4), "s", 12),
      q(R(28, 118, 58, 20, 7), "d", 12, 0, { dir: "h" }),
      q([36, 48, 60, 72].map((x) => P([[x, 121], [x + 5, 128], [x, 135], [x - 5, 128]])).join(""), "a", 2, 12),
      q(R(95, 119, 10, 18, 2), "s", 12),
      q("M104 119L196 116Q222 114 240 106Q236 122 222 127L104 136Z", "m", 5, 3.5),
      q("M106 131Q120 128 134 131T162 129T190 127T218 123L222 127L104 136Z", "w", 0.6, 8.5),
      q(E(90, 128, 6, 26), "s", 16, -2),
    ] },
    { id: "kunai", name: "Kunai", jp: "苦無", meaning: "Utility, stealth, the edge", cat: "blades", rot: 45, parts: [
      q(ring(128, 214, 16, 8), "m", 8, 2),
      q(R(119, 140, 18, 62, 4), "d", 12, 0, { dir: "h" }),
      q([146, 160, 174, 188].map((y) => R(116, y, 24, 7, 3.5)).join(""), "a", 2, 12),
      q(P([[128, 28], [152, 96], [147, 126], [138, 142], [118, 142], [109, 126], [104, 96]], 3), "m", 6, 3),
      q(P([[128, 28], [152, 96], [147, 126], [138, 142], [128, 142]], 2), "m", 0.5, 9, { dir: "h" }),
    ] },
    { id: "shuriken", name: "Shuriken", jp: "手裏剣", meaning: "Speed, aim, a quick win", cat: "blades", parts: [
      q(star(128, 128, 100, 24, 4, -90, 3), "m", 10),
      q([0, 1, 2, 3].map((i) => P([[128, 128], pt(128, 128, 97, -90 + 90 * i), pt(128, 128, 23, -45 + 90 * i)])).join(""), "m", 0.5, 10, { dir: "h" }),
      q(C(128, 128, 20), "s", 3, 10),
      q(C(128, 128, 9), "d", 1, 13),
    ] },
    { id: "hira-shuriken", name: "Hira shuriken", jp: "八方手裏剣", meaning: "All directions at once", cat: "blades", parts: [
      q(star(128, 128, 100, 50, 8, -90, 2), "m", 8),
      q([...Array(8)].map((_, i) => P([[128, 128], pt(128, 128, 97, -90 + 45 * i), pt(128, 128, 49, -67.5 + 45 * i)])).join(""), "m", 0.4, 8, { dir: "h" }),
      q(ring(128, 128, 42, 34), "s", 1.5, 8),
      q(C(128, 128, 14), "d", 1, 8),
    ] },
    { id: "tsuba", name: "Tsuba", jp: "鍔", meaning: "Guard, craft, heritage", cat: "blades", parts: [
      q(C(128, 128, 96) + P([[118, 92], [138, 92], [134, 150], [122, 150]], 3) + E(80, 128, 10, 22) + E(176, 128, 10, 22), "d", 12, 0, { eo: true }),
      q(ring(128, 128, 96, 86), "s", 2, 12),
      q(sakura(88, 78, 17, -90) + sakura(170, 184, 15, -60) + sakura(174, 74, 10, -80) + sakura(86, 182, 9, -100), "s", 2, 12),
    ] },
    { id: "kabuto", name: "Kabuto", jp: "兜", meaning: "Courage, protection, leadership", cat: "blades", parts: [
      q("M56 150Q128 128 200 150L214 176Q128 152 42 176Z", "d", 10),
      q("M42 178Q128 154 214 178L228 204Q128 178 28 204Z", "a", 10),
      q("M30 206Q128 180 226 206L236 228Q128 202 20 228Z", "d", 10),
      q(P([[60, 150], [30, 124], [42, 108], [78, 140]], 6), "a", 8, 4),
      q(P([[60, 150], [30, 124], [42, 108], [78, 140]], 6), "a", 8, 4, { fx: true }),
      q("M64 152Q60 72 128 62Q196 72 192 152Z", "m", 18, 0, { dir: "h" }),
      q([-32, -16, 0, 16, 32].map((dx) => `M${128 + dx * 0.3} 66Q${128 + dx * 1.5} 82 ${128 + dx * 1.9} 148`).join(""), "d", 0.4, 18, { w: 1.6, op: 0.7 }),
      q(C(128, 66, 7), "s", 3, 18),
      q("M58 146Q128 162 198 146L202 158Q128 176 54 158Z", "d", 8, 16),
      q("M120 142Q72 122 56 36Q90 96 126 124Z", "s", 4, 22),
      q("M120 142Q72 122 56 36Q90 96 126 124Z", "s", 4, 22, { fx: true }),
      q(C(128, 140, 12), "s", 4, 22),
      q(sakura(128, 140, 9, -90), "a", 1, 26),
    ] },

    // ── Shrine & temple
    { id: "torii", name: "Torii", jp: "鳥居", meaning: "A gateway, a new chapter", cat: "shrine", parts: [
      q(R(72, 80, 16, 140, 3), "a", 12, 0, { dir: "h" }),
      q(R(168, 80, 16, 140, 3), "a", 12, 0, { dir: "h" }),
      q(R(66, 206, 28, 18, 3), "d", 14, -1),
      q(R(162, 206, 28, 18, 3), "d", 14, -1),
      q(R(48, 106, 160, 13, 2), "a", 10, 1),
      q(R(121, 78, 14, 30, 1), "a", 8, 2),
      q(R(42, 70, 172, 14, 2), "a", 12),
      q("M18 44Q128 68 238 44L232 60Q128 82 24 60Z", "d", 14, -1),
      q(R(112, 80, 32, 24, 3), "d", 3, 10),
      q(R(118, 86, 20, 12, 2), "s", 1, 13),
    ] },
    { id: "pagoda", name: "Pagoda", jp: "五重塔", meaning: "Growth in layers, calm strength", cat: "shrine", parts: (() => {
      const roof = (y, w, h) => { const l = 128 - w / 2, r = 128 + w / 2; return `M${l} ${y + h - 6}Q${128 - w * 0.3} ${y + h * 0.55} ${128 - w * 0.14} ${y}L${128 + w * 0.14} ${y}Q${128 + w * 0.3} ${y + h * 0.55} ${r} ${y + h - 6}L${r - 4} ${y + h + 4}Q128 ${y + h + 10} ${l + 4} ${y + h + 4}Z`; };
      return [
        q(R(102, 88, 52, 24, 2), "d", 12), q(R(94, 136, 68, 26, 2), "d", 14), q(R(86, 188, 84, 28, 2), "d", 16),
        q(R(118, 94, 20, 14, 2), "g", 0, 12, { c: "#ffb547" }), q(R(114, 142, 28, 16, 2), "g", 0, 14, { c: "#ffb547" }), q(R(110, 194, 36, 18, 2), "g", 0, 16, { c: "#ffb547" }),
        q(R(70, 214, 116, 14, 3), "s", 20, -2),
        q(roof(62, 124, 24), "m", 18, -3), q(roof(110, 156, 26), "m", 20, -3), q(roof(160, 188, 28), "m", 22, -3),
        q(R(125, 20, 6, 44, 2), "s", 6, 3),
        q([30, 40, 50].map((y) => R(119, y, 18, 4, 2)).join(""), "s", 6, 3),
      ];
    })() },
    { id: "toro", name: "Stone lantern", jp: "灯籠", meaning: "Guidance, a light on the path", cat: "shrine", parts: [
      q(R(80, 208, 96, 18, 4), "m", 16),
      q(R(114, 150, 28, 60, 4), "m", 12, 2, { dir: "h" }),
      q(P([[90, 134], [166, 134], [158, 152], [98, 152]], 3), "m", 16),
      q(R(98, 94, 60, 42, 4), "d", 12, 2),
      q(R(114, 102, 28, 26, 3), "g", 0, 14, { c: "#ffb44a" }),
      q("M62 94Q96 86 116 62L140 62Q160 86 194 94L188 102L68 102Z", "m", 18, -1),
      q(R(120, 54, 16, 10, 2), "m", 8, 4),
      q(C(128, 46, 12), "m", 10, 3),
    ] },
    { id: "chochin", name: "Chōchin", jp: "提灯", meaning: "Festival, welcome, warmth", cat: "shrine", parts: [
      q(R(122, 14, 12, 14, 3), "d", 6, 6),
      q(E(128, 128, 66, 90), "a", 18, 0, { dir: "h" }),
      q([-3, -2, -1, 1, 2, 3].map((k) => { const y = 128 + k * 21, hw = 66 * Math.sqrt(1 - ((k * 21) / 90) ** 2); return `M${f(128 - hw)} ${y}Q128 ${y + 7} ${f(128 + hw)} ${y}`; }).join(""), "d", 0.3, 18, { w: 1.6, op: 0.55 }),
      q(C(128, 128, 30), "w", 1, 18),
      q(tomoe3(128, 128, 24), "a", 1, 19),
      q(R(94, 26, 68, 16, 6), "d", 12, 3),
      q(R(94, 214, 68, 16, 6), "d", 12, 3),
      q(R(124, 230, 8, 16, 3), "s", 4, 7),
    ] },
    { id: "bonsho", name: "Temple bell", jp: "梵鐘", meaning: "A call, a reset, mindfulness", cat: "shrine", parts: [
      q(ring(128, 30, 13, 6), "m", 6, 6),
      q("M84 52Q84 42 94 42L162 42Q172 42 172 52L176 180Q178 196 192 202L64 202Q78 196 80 180Z", "m", 20, 0, { dir: "h" }),
      q(R(124, 42, 8, 112, 1), "s", 1.5, 20),
      q(R(80, 96, 96, 6, 2), "s", 1.5, 20),
      q(R(78, 150, 100, 8, 2), "s", 1.5, 20),
      q(circles([92, 101, 110, 146, 155, 164].flatMap((x) => [54, 64, 74, 84].map((y) => [x, y])), 3), "s", 2, 20),
      q(C(102, 176, 9) + C(154, 176, 9), "s", 2, 20),
      q(R(60, 196, 136, 12, 5), "m", 22, -1),
    ] },
    { id: "suzu", name: "Suzu bell", jp: "鈴", meaning: "Good fortune, a gentle signal", cat: "shrine", parts: [
      q(R(120, 14, 16, 64, 8), "a", 10, 4, { dir: "h" }),
      q([24, 38, 52, 66].map((y) => P([[120, y + 6], [136, y - 2], [136, y + 4], [120, y + 12]])).join(""), "w", 1, 14),
      q(ring(128, 86, 14, 7), "s", 8, 4),
      q(C(128, 152, 62), "s", 20, 0, { dir: "h" }),
      q("M68 142Q128 156 188 142", "m", 1, 20, { w: 5 }),
      q(C(96, 176, 7) + C(160, 176, 7) + R(96, 172, 64, 8, 4) + R(124, 176, 8, 30, 3), "d", 1, 20),
    ] },
    { id: "omamori", name: "Omamori", jp: "御守", meaning: "Protection, a wish you carry", cat: "shrine", parts: [
      q(ring(128, 40, 16, 9), "s", 6, 4),
      q("M84 86Q84 64 106 64L150 64Q172 64 172 86L176 206Q176 220 162 220L94 220Q80 220 80 206Z", "a", 14),
      q(R(114, 56, 28, 16, 6), "s", 8, 10),
      q(R(92, 82, 72, 128, 8), "s", 0.4, 14, { w: 2 }),
      q(sakura(128, 124, 26, -90), "s", 2, 14),
      q(C(128, 124, 6), "a", 1, 16),
      q("M100 178Q114 166 128 178Q142 166 156 178M100 192Q114 180 128 192Q142 180 156 192", "s", 0.5, 14, { w: 2.4 }),
    ] },
    { id: "kitsune", name: "Kitsune mask", jp: "狐面", meaning: "Mystery, wit, a second self", cat: "shrine", parts: [
      q(P([[62, 108], [64, 26], [112, 72]], 8), "w", 12),
      q(P([[62, 108], [64, 26], [112, 72]], 8), "w", 12, 0, { fx: true }),
      q(P([[72, 94], [72, 46], [100, 74]], 5), "a", 1, 12),
      q(P([[72, 94], [72, 46], [100, 74]], 5), "a", 1, 12, { fx: true }),
      q(P([[128, 62], [176, 74], [202, 112], [186, 156], [152, 204], [128, 214], [104, 204], [70, 156], [54, 112], [80, 74]], 14), "w", 16),
      q("M80 106Q98 88 116 104Q98 98 80 106Z", "a", 1, 16),
      q("M80 106Q98 88 116 104Q98 98 80 106Z", "a", 1, 16, { fx: true }),
      q("M78 122Q98 106 118 120Q98 128 78 122Z", "d", 1, 16),
      q("M78 122Q98 106 118 120Q98 128 78 122Z", "d", 1, 16, { fx: true }),
      q("M128 74Q142 92 128 112Q114 92 128 74Z", "a", 1, 16),
      q("M70 150Q86 146 98 154M76 164Q90 162 100 168", "a", 0.5, 16, { w: 3 }),
      q("M70 150Q86 146 98 154M76 164Q90 162 100 168", "a", 0.5, 16, { w: 3, fx: true }),
      q(E(128, 198, 11, 7), "d", 2, 16),
      q("M110 178Q128 188 146 178", "a", 0.5, 16, { w: 3 }),
    ] },
    { id: "daruma", name: "Daruma", jp: "達磨", meaning: "Perseverance, goals, fall down seven times", cat: "shrine", parts: [
      q(E(128, 138, 82, 88), "a", 20, 0, { dir: "h" }),
      q(E(128, 116, 50, 46), "w", 2, 20),
      q(C(106, 110, 9), "d", 1, 22),
      q(ring(150, 110, 12, 10), "d", 1, 22),
      q("M86 92Q100 80 118 90Q102 88 88 98Z", "s", 1, 22),
      q("M86 92Q100 80 118 90Q102 88 88 98Z", "s", 1, 22, { fx: true }),
      q("M98 140Q113 130 128 140Q143 130 158 140Q143 152 128 146Q113 152 98 140Z", "s", 1, 22),
      q(C(128, 126, 4), "d", 1, 22),
      q(C(128, 194, 18), "s", 2, 20),
      q(sakura(128, 194, 11, -90), "a", 1, 22),
    ] },

    // ── Neon & street
    { id: "led-yama", name: "LED tile", jp: "山", meaning: "Mountain, ambition, a bold sign", cat: "street", parts: ledTile(48, 48, 160, YAMA, "#ffb11a") },
    { id: "led-nihon", name: "Sign post", jp: "日本", meaning: "Wayfinding, Japan, a landmark", cat: "street", parts: [
      q(R(122, 6, 12, 244, 6), "m", 10, 0, { dir: "h" }),
      q([70, 92, 154, 176].map((y) => R(118, y, 20, 8, 3)).join(""), "s", 12, -1),
      ...ledTile(28, 38, 96, NICHI, "#ff4a2a", 4),
      ...ledTile(132, 122, 96, HON, "#2f8bff", 4),
    ] },
    { id: "ramen-sign", name: "Ramen sign", jp: "ラーメン", meaning: "Late night, comfort, open now", cat: "street", parts: (() => {
      const out = [q(R(66, 40, 22, 10, 3) + R(66, 200, 22, 10, 3), "s", 8, 2), q(R(86, 14, 84, 226, 10), "m", 12, 0, { dir: "h" }), q(R(94, 22, 68, 210, 6), "d", 1.5, 12)];
      let on = "", off = "";
      KANA.forEach((g, i) => { const d = dots(g, 105.6, 28.4 + i * 50.8, 6.4, 2.4); on += d.on; off += d.off; });
      out.push(q(off, "u", 0, 13.5, { c: "#ff3b4a" }), q(on, "g", 0, 13.5, { c: "#ff3b4a" }));
      return out;
    })() },
    { id: "seven-seg", name: "Countdown", jp: "表示器", meaning: "Timing, countdown, what's next", cat: "street", parts: [
      q(P([[14, 166], [242, 124], [242, 148], [14, 190]], 3), "m", 12),
      q(R(70, 136, 22, 46, 5), "m", 20, -2),
      q(R(86, 36, 108, 184, 34), "a", 18, 0, { dir: "h" }),
      q(R(98, 50, 84, 156, 26), "d", 2, 18),
      q(vseg(170, 72, 54), "u", 0, 20, { c: "#d07bff" }),
      q(hseg(114, 70, 52) + vseg(110, 72, 54) + hseg(114, 128, 52) + vseg(110, 130, 54) + hseg(114, 186, 52) + vseg(170, 130, 54), "g", 0, 20, { c: "#d07bff" }),
    ] },
    { id: "walk-signal", name: "Walk signal", jp: "歩行者信号", meaning: "Go, permission, move forward", cat: "street", parts: [
      q(R(176, 60, 56, 12, 4), "m", 8, 4),
      q(R(76, 30, 104, 196, 18), "m", 18, 0, { dir: "h" }),
      q(R(88, 44, 80, 82, 12), "d", 2, 18),
      q(R(88, 134, 80, 82, 12), "d", 2, 18),
      q(visor(128, 50, 44, 8), "m", 10, 18),
      q(visor(128, 140, 44, 8), "m", 10, 18),
      q(C(128, 62, 7) + R(117, 72, 22, 28, 5) + R(118, 98, 8, 20, 3) + R(130, 98, 8, 20, 3), "u", 0, 20, { c: "#ff3b30" }),
      q(C(132, 152, 7) + P([[124, 160], [140, 160], [146, 186], [122, 186]], 3) + P([[124, 184], [134, 184], [122, 208], [112, 206]], 2) + P([[134, 184], [144, 182], [154, 206], [146, 208]], 2) + P([[126, 164], [132, 168], [114, 184], [110, 180]], 2) + P([[138, 164], [144, 162], [156, 180], [150, 182]], 2), "g", 0, 20, { c: "#19e3b1" }),
    ] },
    { id: "traffic-light", name: "Traffic light", jp: "信号機", meaning: "Order, flow, the right moment", cat: "street", parts: [
      q(R(120, 18, 16, 64, 4), "m", 8, 4, { dir: "h" }),
      q(R(26, 74, 204, 76, 24), "m", 16),
      ...[[66, "#19e3b1", "g"], [128, "#ffc21a", "u"], [190, "#ff3b30", "u"]].flatMap(([x, c, m]) => [
        q(C(x, 112, 28), "d", 2, 16),
        q(C(x, 112, 22), m, 0, 18, { c }),
        q(visor(x, 106, 31, 6), "m", 12, 18),
      ]),
    ] },
    { id: "fumikiri", name: "Rail crossing", jp: "踏切", meaning: "Caution, pause, crossing over", cat: "street", parts: [
      q(R(122, 36, 12, 192, 4), "m", 8, 2, { dir: "h" }),
      q(R(102, 216, 52, 14, 4), "d", 14),
      q(R(40, 47, 176, 26, 4), "e", 10, 4, { c: "#ffcc1a", r: 28, o: [128, 60] }),
      q([0, 1, 2, 3, 4, 5].map((i) => R(50 + i * 30, 47, 15, 26)).join(""), "d", 0.5, 14, { r: 28, o: [128, 60] }),
      q(R(40, 47, 176, 26, 4), "e", 10, 6, { c: "#ffcc1a", r: -28, o: [128, 60] }),
      q([0, 1, 2, 3, 4, 5].map((i) => R(50 + i * 30, 47, 15, 26)).join(""), "d", 0.5, 16, { r: -28, o: [128, 60] }),
      q(C(128, 60, 7), "m", 3, 16.5),
      q(R(60, 118, 136, 10, 4), "m", 8, 3),
      q(C(76, 146, 25) + C(180, 146, 25), "d", 10, 2),
      q(C(76, 146, 18), "g", 0, 12, { c: "#ff3a24" }),
      q(C(180, 146, 18), "u", 0, 12, { c: "#ff3a24" }),
      q(visor(76, 140, 27, 6) + visor(180, 140, 27, 6), "d", 10, 12),
      q(R(98, 180, 60, 24, 5), "d", 4, 2),
      q(P([[106, 192], [116, 184], [116, 200]]) + P([[150, 192], [140, 184], [140, 200]]), "w", 0.5, 6),
    ] },
    { id: "vending", name: "Vending machine", jp: "自販機", meaning: "Always open, instant, convenience", cat: "street", parts: [
      q(R(54, 22, 148, 214, 10), "m", 30, 0, { dir: "h" }),
      q(R(64, 32, 128, 16, 4), "g", 0, 30, { c: "#5ad1ff" }),
      q(R(64, 54, 128, 94, 6), "d", 2, 30),
      ...[["a"], ["s"], ["e", "#3aa0ff"], ["w"], ["e", "#47d16b"]].map(([m, c], i) => q([0, 1, 2].map((r) => R(70 + ((i + r * 2) % 5) * 24, 60 + r * 30, 16, 24, 5)).join(""), m, 1.5, 32, { c, dir: "h" })),
      q(circles([0, 1, 2, 3, 4].map((i) => [78 + i * 24, 154]), 3), "g", 0, 32, { c: "#ff5a3a" }),
      q(R(64, 164, 88, 34, 4), "d", 2, 30),
      q(R(70, 172, 76, 10, 2), "g", 0, 32, { c: "#7dff9a" }),
      q(R(160, 164, 32, 34, 4), "d", 2, 30),
      q(R(172, 170, 8, 16, 2), "s", 1, 32),
      q(R(66, 206, 124, 22, 6), "d", 2, 30),
      q(R(72, 210, 112, 14, 3), "m", 1, 32),
    ] },
    { id: "gacha", name: "Gacha", jp: "ガチャ", meaning: "Surprise, luck, collect them all", cat: "street", parts: [
      q(C(128, 84, 64), "e", 14, 0, { c: "#a9cff5" }),
      ...[[100, 74, "a"], [132, 58, "s"], [160, 84, "e", "#3aa0ff"], [112, 108, "s"], [146, 112, "a"], [128, 122, "e", "#47d16b"], [152, 46, "a"], [104, 44, "e", "#ffcc1a"]].flatMap(([x, y, m, c]) => [
        q(C(x, y, 14), "w", 3, 14),
        q(`M${x - 14} ${y}A14 14 0 0 1 ${x + 14} ${y}Z`, m, 3, 14, { c }),
      ]),
      q("M86 62Q96 34 128 26Q102 38 92 66Z", "w", 0, 18, { op: 0.85 }),
      q(R(72, 140, 112, 92, 16), "a", 20),
      q(R(76, 128, 104, 18, 6), "m", 22, -1),
      q(C(128, 178, 21), "m", 4, 20),
      q(R(110, 174, 36, 8, 4), "s", 3, 24),
      q(R(108, 206, 40, 18, 6), "d", 2, 20),
      q(R(84, 150, 26, 14, 3), "w", 1, 20),
    ] },
    { id: "arcade", name: "Arcade", jp: "ゲーセン", meaning: "Play, high score, nostalgia", cat: "street", parts: (() => {
      const h = dots(HEART, 107.5, 94, 6, 2.4);
      return [
        q(R(66, 22, 124, 212, 8), "a", 30, 0, { dir: "h" }),
        q(R(74, 30, 108, 28, 5), "g", 0, 30, { c: "#ff4fd8" }),
        q(R(76, 64, 104, 82, 8), "d", 2, 30),
        q(R(84, 72, 88, 66, 5), "e", 1, 32, { c: "#0b1440" }),
        q(h.on, "g", 0, 33, { c: "#3dfcff" }),
        q(R(90, 78, 30, 4, 1) + R(140, 78, 26, 4, 1), "g", 0, 33, { c: "#ffe14d" }),
        q(P([[66, 150], [190, 150], [200, 178], [56, 178]], 4), "m", 36, -4),
        q(R(92, 140, 6, 22, 3), "d", 3, 32),
        q(C(95, 140, 8), "e", 6, 32, { c: "#ff3b30" }),
        q(C(140, 164, 6), "e", 3, 32, { c: "#ffd400" }), q(C(158, 161, 6), "e", 3, 32, { c: "#3aa0ff" }), q(C(176, 164, 6), "e", 3, 32, { c: "#4dff88" }),
        q(R(108, 190, 40, 32, 4), "d", 2, 30),
        q(R(115, 198, 7, 14, 2) + R(134, 198, 7, 14, 2), "g", 0, 32, { c: "#ff7a2a" }),
      ];
    })() },
    { id: "shinkansen", name: "Shinkansen", jp: "新幹線", meaning: "Speed, punctuality, the future", cat: "street", rot: -6, parts: [
      q(R(12, 192, 232, 8, 2), "m", 30, -6),
      q("M24 172L24 118Q24 108 36 106L120 104Q170 104 206 128Q230 144 236 164Q238 176 226 178L30 178Q24 178 24 172Z", "w", 22),
      q(R(40, 178, 170, 10, 4), "d", 18, 2),
      q([0, 1, 2, 3, 4].map((i) => R(34 + i * 20, 118, 13, 11, 3)).join(""), "d", 1, 22),
      q("M150 112Q178 116 198 132L172 135Q160 122 144 120Z", "d", 1, 22),
      q("M24 148L208 148Q224 156 232 168L24 160Z", "a", 1, 22),
      q("M24 165L230 171L229 174L24 170Z", "a", 0.6, 22),
      q(E(222, 165, 6, 3), "g", 0, 23, { c: "#fff2b0" }),
    ] },
    { id: "postbox", name: "Post box", jp: "郵便ポスト", meaning: "Messages, sending, connection", cat: "street", parts: [
      q(R(74, 212, 108, 18, 4), "d", 22, -1),
      q(R(80, 64, 96, 152, 6), "a", 20, 0, { dir: "h" }),
      q("M70 66Q70 28 128 26Q186 28 186 66L190 74L66 74Z", "a", 24, -2, { dir: "h" }),
      q(R(96, 86, 64, 10, 4) + R(96, 104, 64, 10, 4), "d", 2, 20),
      q(C(128, 150, 22), "w", 1.5, 20),
      q(R(116, 140, 24, 4, 1) + R(116, 148, 24, 4, 1) + R(126, 148, 4, 16, 1), "a", 1, 21.5),
      q(R(104, 180, 48, 24, 4), "d", 0.4, 20, { w: 2 }),
    ] },
    { id: "manhole", name: "Manhole", jp: "マンホール", meaning: "Local pride, art underfoot", cat: "street", parts: [
      q(C(128, 128, 102), "m", 12),
      q(C(128, 128, 90), "d", 2, 10),
      q(circles([...Array(28)].map((_, i) => pt(128, 128, 82, (i * 360) / 28)), 2.6), "m", 2, 12),
      q([[98, 178], [158, 178], [128, 196]].map(([x, y]) => [26, 18, 10].map((r) => `M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`).join("")).join(""), "m", 0.6, 12, { w: 2.4 }),
      q(sakura(128, 104, 34, -90) + sakura(82, 120, 16, -70) + sakura(174, 118, 16, -110), "s", 3, 12),
      q(C(128, 104, 8), "a", 1, 15),
    ] },

    // ── Craft & objects
    { id: "sensu", name: "Sensu fan", jp: "扇子", meaning: "Elegance, unfolding, good luck", cat: "craft", parts: (() => {
      const N = 12, a0 = 200, st = 140 / N, out = [];
      out.push(q([...Array(N + 1)].map((_, i) => P([[128, 200], pt(128, 200, 50, a0 + i * st - 1.6), pt(128, 200, 50, a0 + i * st + 1.6)])).join(""), "d", 4, 2));
      for (let i = 0; i < N; i++) out.push(q(sector(128, 200, 112, 46, a0 + i * st, a0 + (i + 1) * st), "m", 4, i % 2 ? 2 : 0, { dir: i % 2 ? "h" : "v" }));
      out.push(q(C(128, 118, 15), "a", 1, 6));
      out.push(q([a0, a0 + 140].map((a) => P([[128, 200], pt(128, 200, 114, a - 1.8), pt(128, 200, 114, a + 1.8)])).join(""), "s", 6, 2));
      out.push(q(C(128, 200, 8), "s", 4, 8));
      return out;
    })() },
    { id: "uchiwa", name: "Uchiwa fan", jp: "団扇", meaning: "Summer, festivals, a cool breeze", cat: "craft", parts: [
      q(R(121, 150, 14, 84, 7), "d", 10, 2, { dir: "h" }),
      q(E(128, 100, 88, 80), "w", 8, 3),
      q([...Array(15)].map((_, i) => { const a = 200 + i * 10; return `M128 172L${f(128 + 86 * Math.cos((a * Math.PI) / 180))} ${f(100 + 78 * Math.sin((a * Math.PI) / 180))}`; }).join(""), "m", 0, 11, { w: 1.2, op: 0.5 }),
      q(C(128, 96, 34), "a", 1, 11),
      q("M52 138Q68 128 84 138T116 138T148 138T180 138T204 138", "s", 0.5, 11, { w: 3 }),
      q(E(128, 100, 88, 80), "s", 0.6, 11, { w: 4 }),
    ] },
    { id: "wagasa", name: "Wagasa", jp: "和傘", meaning: "Shelter, care, rainy-day calm", cat: "craft", parts: [
      q(R(124, 110, 8, 96, 3), "m", 6, 6, { dir: "h" }),
      q(R(119, 196, 18, 36, 7), "d", 8, 5),
      q(R(119, 204, 18, 4, 1) + R(119, 214, 18, 4, 1) + R(119, 224, 18, 4, 1), "s", 0.5, 13),
      q("M26 122Q38 48 128 34Q218 48 230 122Q209 112 188 122Q168 112 148 122Q128 112 108 122Q88 112 68 122Q47 112 26 122Z", "a", 14, 2, { dir: "h" }),
      q([26, 68, 108, 148, 188, 230].map((x) => `M128 36Q${f(128 + (x - 128) * 0.72)} 50 ${x} 122`).join(""), "w", 0.4, 16, { w: 1.5, op: 0.8 }),
      q(E(128, 42, 18, 7), "s", 2, 16),
      q(C(128, 30, 5), "s", 4, 14),
    ] },
    { id: "tetsubin", name: "Tetsubin", jp: "鉄瓶", meaning: "Hospitality, patience, tea time", cat: "craft", parts: [
      q("M76 100Q74 28 128 28Q182 28 180 100", "s", 6, 8, { w: 9 }),
      q(P([[192, 142], [230, 104], [240, 112], [204, 164]], 6), "d", 12, 4),
      q("M50 152Q50 92 128 90Q206 92 206 152Q206 212 128 214Q50 212 50 152Z", "d", 22, 0, { dir: "h" }),
      q(circles([...Array(10)].flatMap((_, i) => [...Array(6)].map((_, j) => [70 + i * 13 + (j % 2) * 6, 112 + j * 12])).filter(([x, y]) => ((x - 128) / 72) ** 2 + ((y - 152) / 58) ** 2 < 0.82), 3.4), "m", 2, 22),
      q("M90 98Q90 78 128 76Q166 78 166 98Z", "d", 4, 22),
      q(C(128, 74, 7), "s", 4, 24),
      q(C(76, 102, 6) + C(180, 102, 6), "s", 3, 22),
    ] },
    { id: "sake", name: "Sake set", jp: "徳利", meaning: "Celebration, a toast, together", cat: "craft", parts: [
      q("M112 40L144 40L142 60Q140 74 152 84Q196 116 192 176Q190 212 128 214Q66 212 64 176Q60 116 104 84Q116 74 114 60Z", "w", 20, 0, { x: -26, dir: "h" }),
      q(R(108, 32, 40, 10, 4), "w", 22, -1, { x: -26 }),
      q("M70 150Q128 140 186 150L188 162Q128 152 68 162Z", "e", 1, 20, { x: -26, c: "#1f5fd1" }),
      q("M88 104Q128 96 168 104L174 112Q128 104 82 112Z", "e", 1, 20, { x: -26, c: "#1f5fd1" }),
      q("M168 180L232 180L224 216Q200 226 176 216Z", "w", 16, 0, { dir: "h" }),
      q(E(200, 180, 32, 7), "w", 2, 16),
      q(E(200, 180, 26, 5), "e", 1, 18, { c: "#1f5fd1" }),
      q(E(200, 180, 14, 2.6), "w", 0.5, 19),
    ] },
    { id: "hanko", name: "Hanko", jp: "判子", meaning: "Approval, identity, signed off", cat: "craft", parts: [
      q(R(146, 152, 76, 76, 8), "a", 2),
      q(R(154, 160, 60, 60, 4), "w", 0.5, 2, { w: 3 }),
      q(R(163, 176, 6, 30, 2) + R(181, 168, 6, 38, 2) + R(199, 176, 6, 30, 2) + R(163, 200, 42, 6, 2), "w", 0.5, 2),
      q(R(68, 40, 56, 132, 24), "d", 18, 0, { r: -14, o: [96, 130], dir: "h" }),
      q(R(68, 74, 56, 8, 1), "s", 1, 18, { r: -14, o: [96, 130] }),
      q(C(96, 56, 6), "s", 1, 18, { r: -14, o: [96, 130] }),
      q(R(64, 166, 64, 14, 4), "a", 20, -1, { r: -14, o: [96, 130] }),
    ] },
    { id: "soroban", name: "Soroban", jp: "算盤", meaning: "Counting, finance, mental math", cat: "craft", parts: (() => {
      const digits = [3, 1, 4, 1, 5, 9, 2, 6], up = [], low = [];
      const bead = (x, y) => P([[x - 10, y], [x - 4, y - 6], [x + 4, y - 6], [x + 10, y], [x + 4, y + 6], [x - 4, y + 6]], 2);
      digits.forEach((d, i) => {
        const x = 51 + i * 22;
        up.push(bead(x, d >= 5 ? 94 : 84));
        const c = d % 5;
        for (let k = 0; k < 4; k++) low.push(bead(x, k < c ? 118 + k * 12 : 178 - (3 - k) * 12));
      });
      return [
        q(digits.map((_, i) => R(49.5 + i * 22, 72, 3, 112)).join(""), "m", 2, 6),
        q(low.join(""), "m", 8, 4, { dir: "h" }),
        q(up.join(""), "a", 8, 4, { dir: "h" }),
        q(R(40, 102, 176, 8, 2), "s", 6, 6),
        q(R(26, 58, 204, 140, 12) + R(40, 72, 176, 112, 4), "d", 16, 0, { eo: true }),
      ];
    })() },
    { id: "kendama", name: "Kendama", jp: "けん玉", meaning: "Skill, balance, practice", cat: "craft", parts: [
      q("M150 100Q214 150 150 214", "s", 0.3, 8, { w: 1.6 }),
      q(R(117, 118, 22, 96, 8), "m", 12, 0, { dir: "h" }),
      q(R(84, 116, 88, 24, 8), "m", 14, -1),
      q(P([[70, 108], [96, 116], [96, 140], [70, 148]], 5), "s", 16, -2),
      q(P([[70, 108], [96, 116], [96, 140], [70, 148]], 5), "s", 16, -2, { fx: true }),
      q(R(108, 208, 40, 18, 7), "s", 16, -2),
      q(P([[123, 118], [133, 118], [128, 90]], 2), "m", 8, 2),
      q(C(128, 66, 44), "a", 24, -6, { dir: "h" }),
      q("M86 60Q128 48 170 60", "w", 0.5, 18, { w: 5 }),
    ] },
    { id: "go-en", name: "Five-yen coin", jp: "五円玉", meaning: "Good connections, fortune", cat: "craft", parts: [
      q(ring(128, 128, 98, 24), "s", 12),
      q(ring(128, 128, 98, 90), "s", 2, 12),
      q(ring(128, 128, 32, 24), "s", 2, 12),
      q([...Array(11)].map((_, i) => {
        const a = -165 + i * 15, c = pt(128, 128, 58, a), t = [-Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)], n = [t[1], -t[0]];
        return rpoly([[c[0] - t[0] * 7, c[1] - t[1] * 7], [c[0] + n[0] * 4, c[1] + n[1] * 4], [c[0] + t[0] * 7, c[1] + t[1] * 7], [c[0] - n[0] * 4, c[1] - n[1] * 4]], 2);
      }).join(""), "s", 2, 12),
      q(`M${s2(pt(128, 128, 46, -172))}A46 46 0 0 1 ${s2(pt(128, 128, 46, -8))}`, "s", 0.6, 12, { w: 2 }),
      q("M64 172Q128 162 192 172M74 186Q128 176 182 186", "s", 0.6, 12, { w: 3 }),
    ] },
    { id: "crane", name: "Paper crane", jp: "折り鶴", meaning: "Hope, healing, a thousand wishes", cat: "craft", parts: [
      q(P([[112, 142], [84, 36], [150, 128]], 2), "m", 5, 0, { dir: "h" }),
      q(P([[160, 148], [172, 158], [228, 92], [222, 90]], 2), "m", 4, 2),
      q(P([[100, 148], [112, 158], [46, 84], [40, 86]], 2), "m", 4, 2),
      q(P([[40, 86], [48, 80], [28, 106]], 1), "a", 4, 2),
      q(P([[92, 150], [128, 128], [180, 150]], 2), "m", 8, 2),
      q(P([[92, 150], [180, 150], [128, 180]], 2), "s", 8, 2, { dir: "h" }),
      q(P([[118, 146], [200, 26], [162, 136]], 2), "m", 5, 10, { dir: "h" }),
      q(P([[118, 146], [200, 26], [148, 120]], 1), "m", 0.4, 15),
    ] },
    { id: "taiko", name: "Taiko drum", jp: "太鼓", meaning: "Rhythm, energy, a heartbeat", cat: "craft", parts: [
      q(P([[78, 186], [178, 186], [196, 236], [60, 236]], 8), "d", 26, -2),
      q(C(128, 122, 92), "a", 22, 0, { dir: "h" }),
      q(C(128, 122, 76), "w", 3, 20),
      q(circles([...Array(28)].map((_, i) => pt(128, 122, 84, (i * 360) / 28)), 3.2), "s", 2, 22),
      q(tomoe3(128, 122, 56), "a", 1, 23),
      q(R(176, 128, 10, 100, 5), "m", 8, 26, { r: -32, o: [181, 178], dir: "h" }),
      q(R(196, 128, 10, 100, 5), "m", 8, 26, { r: -18, o: [201, 178], dir: "h" }),
    ] },
    { id: "shogi", name: "Shogi piece", jp: "王将", meaning: "Strategy, the king, a smart move", cat: "craft", parts: [
      q(P([[128, 36], [184, 62], [198, 214], [58, 214], [72, 62]], 10), "s", 16),
      q(R(98, 92, 60, 10, 3) + R(104, 128, 48, 10, 3) + R(92, 178, 72, 12, 3) + R(123, 92, 10, 98, 3), "d", 1, 16),
    ] },

    // ── Food
    { id: "ramen", name: "Ramen", jp: "ラーメン", meaning: "Comfort, warmth, slurp-worthy", cat: "food", parts: [
      q(R(146, 14, 7, 140, 3), "m", 6, 0, { r: 22, o: [150, 84] }),
      q(R(160, 14, 7, 140, 3), "m", 6, 0, { r: 28, o: [164, 84] }),
      q("M150 64Q140 86 152 104T150 132M160 62Q170 86 158 106T162 132M170 66Q160 90 172 108T168 132", "w", 1, 8, { w: 3.4 }),
      q("M36 118L220 118Q216 198 154 212L102 212Q40 198 36 118Z", "a", 18, 0, { dir: "h" }),
      q(R(100, 206, 56, 14, 4), "a", 16, 1),
      q(E(128, 118, 92, 18), "w", 2, 16),
      q(E(128, 119, 84, 13), "e", 0.5, 18, { c: "#e0a04a" }),
      q(C(96, 114, 13), "w", 2, 18),
      q("M90 114a6 6 0 1 1 6 6", "e", 0.4, 20, { w: 2.4, c: "#ff5fa2" }),
      q(E(142, 112, 15, 9), "w", 2, 18),
      q(E(142, 113, 7, 5), "e", 1, 20, { c: "#ffb21a" }),
      q(R(164, 92, 24, 26, 2), "d", 1, 18, { r: 12, o: [176, 105] }),
      q("M44 138Q58 130 72 138T100 138T128 138T156 138T184 138T212 138", "w", 0.5, 18, { w: 3 }),
    ] },
    { id: "bento", name: "Bento", jp: "弁当", meaning: "Balance, care, made with love", cat: "food", parts: [
      q(R(44, 72, 168, 124, 8), "a", 3),
      q(R(122, 72, 6, 124) + R(128, 132, 84, 6), "d", 14, 3),
      q(R(50, 78, 66, 112, 6), "w", 10, 3),
      q(C(83, 134, 9), "a", 3, 13),
      q(circles([[62, 96], [100, 92], [70, 168], [104, 172], [92, 110], [64, 140]], 1.5), "d", 0.3, 13),
      q(P([[136, 82], [204, 80], [206, 124], [138, 126]], 10), "e", 8, 3, { c: "#ff8a5c" }),
      q("M148 92L192 90M146 104L196 102M146 116L196 114", "w", 0.3, 11, { w: 2, op: 0.7 }),
      q(R(136, 146, 32, 44, 6), "e", 8, 3, { c: "#ffd23f" }),
      q(C(186, 156, 10) + C(198, 168, 10) + C(184, 178, 10) + C(200, 184, 8), "e", 8, 3, { c: "#3fbf5a" }),
      q(R(34, 62, 188, 144, 14) + R(44, 72, 168, 124, 8), "d", 24, 0, { eo: true }),
      q(R(28, 214, 200, 6, 3), "m", 4, 0, { r: -3, o: [128, 217] }),
      q(R(28, 226, 200, 6, 3), "m", 4, 0, { r: -1, o: [128, 229] }),
    ] },
    { id: "sushi", name: "Sushi", jp: "寿司", meaning: "Craft, freshness, simplicity", cat: "food", parts: [
      q(R(40, 130, 104, 50, 24), "w", 18),
      q("M32 134Q52 98 104 100Q146 104 152 130Q148 146 98 146Q50 146 32 134Z", "e", 8, 14, { c: "#ff7a59" }),
      q("M60 112L72 140M80 104L92 142M100 102L112 142M120 106L130 140", "w", 0.4, 22, { w: 2.2, op: 0.8 }),
      q(R(122, 156, 100, 46, 22), "w", 18),
      q(R(116, 138, 112, 32, 10), "e", 8, 14, { c: "#ffcc33" }),
      q(R(160, 132, 22, 74, 3), "d", 2, 22),
    ] },
    { id: "dango", name: "Dango", jp: "団子", meaning: "Sweetness, spring, togetherness", cat: "food", rot: 28, parts: [
      q(R(124, 14, 8, 232, 4), "s", 6, 6, { dir: "h" }),
      q(C(128, 66, 38), "e", 18, 0, { c: "#ff9cc2" }),
      q(C(128, 134, 38), "w", 18),
      q(C(128, 202, 38), "e", 18, 0, { c: "#8fd47a" }),
    ] },
    { id: "onigiri", name: "Onigiri", jp: "おにぎり", meaning: "Simple, homemade, on the go", cat: "food", parts: [
      q(rpoly([[128, 40], [218, 196], [38, 196]], 36), "w", 20),
      q(R(92, 150, 72, 52, 6), "d", 2, 20),
      q(C(128, 110, 10), "a", 2, 20),
      q(circles([[104, 124], [150, 130], [118, 88], [140, 96], [96, 142], [160, 146]], 1.6), "d", 0.3, 20),
    ] },

    // ── Nature
    { id: "fuji", name: "Mount Fuji", jp: "富士山", meaning: "Ambition, the summit, stillness", cat: "nature", parts: [
      q(C(178, 86, 36), "a", 8),
      q(P([[14, 214], [98, 92], [158, 92], [242, 214]], 8), "m", 16),
      q("M98 92L158 92L184 130L170 122L158 138L144 120L128 140L112 120L98 138L86 122L72 130Z", "w", 1, 16),
      q(cloud(30, 190) + cloud(162, 176), "s", 6, 16),
    ] },
    { id: "seigaiha", name: "Seigaiha", jp: "青海波", meaning: "Calm waves, peace, continuity", cat: "nature", parts: [
      q(R(28, 28, 200, 200, 44), "d", 12),
      ...[[80, [68, 128, 188]], [110, [98, 158]], [140, [68, 128, 188]], [170, [98, 158]], [200, [68, 128, 188]]].flatMap(([y, xs]) => xs.flatMap((x) => [
        q(`M${x - 30} ${y}A30 30 0 0 1 ${x + 30} ${y}Z`, "d", 0, 12),
        q([28, 20, 12].map((r) => `M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`).join("") + C(x, y - 2, 3.5), "m", 0.4, 12, { w: 2.6 }),
      ])),
      q(R(28, 28, 200, 200, 44), "s", 0.6, 12, { w: 4 }),
    ] },
    { id: "sakura", name: "Sakura", jp: "桜", meaning: "Beauty, renewal, the moment", cat: "nature", parts: [
      q(sakura(74, 70, 36, -70), "s", 10),
      q(petal(44, 204, 30, -60), "m", 8),
      q(sakura(140, 140, 84, -90), "m", 16),
      q(C(140, 140, 16), "s", 4, 16),
      q([...Array(10)].map((_, i) => `M140 140L${s2(pt(140, 140, 30, i * 36 - 90))}`).join(""), "s", 0.5, 16, { w: 2 }),
      q(circles([...Array(10)].map((_, i) => pt(140, 140, 32, i * 36 - 90)), 3.2), "a", 1, 17),
    ] },
    { id: "koi", name: "Koi", jp: "鯉", meaning: "Persistence, luck, going upstream", cat: "nature", parts: koi() },
    { id: "ginkgo", name: "Ginkgo", jp: "銀杏", meaning: "Longevity, resilience, autumn", cat: "nature", parts: [
      q("M128 186Q74 162 34 92Q78 50 120 62L128 92L136 62Q178 50 222 92Q182 162 128 186Z", "m", 8, -2, { r: -38, o: [128, 186], k: 0.7 }),
      q("M128 184Q126 210 112 234", "s", 4, 3, { w: 6 }),
      q("M128 186Q74 162 34 92Q78 50 120 62L128 92L136 62Q178 50 222 92Q182 162 128 186Z", "s", 10),
      q([-58, -42, -26, -12, 12, 26, 42, 58].map((a) => `M128 182L${s2(pt(128, 186, 104, -90 + a))}`).join(""), "s", 0.4, 10, { w: 1.2, op: 0.6 }),
    ] },
  ];

  /* ---------- Finishes and materials ---------- */
  const METAL = {
    chrome: { face: [[0, "#ffffff"], [0.22, "#dde3ea"], [0.45, "#8e97a3"], [0.5, "#2c3239"], [0.55, "#c9d1da"], [0.72, "#f5f8fb"], [1, "#7b8590"]], side: ["#b4bcc6", "#5d6670", "#22272e"] },
    gold: { face: [[0, "#fffbe8"], [0.22, "#ffe08a"], [0.45, "#c88b22"], [0.5, "#5b3507"], [0.55, "#f3c55a"], [0.72, "#fff1ba"], [1, "#a8701b"]], side: ["#dcaa48", "#8c5b14", "#3b2405"] },
    holo: { face: [[0, "#fff6ff"], [0.2, "#ffc4ef"], [0.42, "#a58bff"], [0.5, "#3a2e8c"], [0.55, "#8ff0ff"], [0.72, "#eafbff"], [1, "#c48bff"]], side: ["#bba5ff", "#6b50d1", "#2a1e66"] },
  };
  const PEARL = { face: [[0, "#ffffff"], [0.42, "#eff1f4"], [0.5, "#cdd3da"], [0.56, "#fafbfc"], [1, "#c3c9d1"]], side: ["#d8dde3", "#9aa2ac", "#5c646e"] };
  const DARK = { face: [[0, "#727a85"], [0.38, "#2d3239"], [0.5, "#111317"], [0.56, "#3d434b"], [1, "#17191d"]], side: ["#454b54", "#1c1f24", "#09090b"] };
  const enamelCache = new Map();
  const enamel = (c) => {
    if (!enamelCache.has(c)) enamelCache.set(c, { face: [[0, tint(c, 0.6)], [0.3, tint(c, 0.12)], [0.48, c], [0.52, shade(c, 0.28)], [0.58, tint(c, 0.18)], [1, shade(c, 0.32)]], side: [shade(c, 0.18), shade(c, 0.48), shade(c, 0.75)] });
    return enamelCache.get(c);
  };
  const FINISHES = [
    { id: "chrome", label: "Chrome", m: "chrome", s: "gold", a: "#ec3b26", sw: ["#ffffff", "#9aa3ae", "#2c3239", "#e9eef3"] },
    { id: "gold", label: "Gold", m: "gold", s: "chrome", a: "#22327a", sw: ["#fff3c0", "#e0a83a", "#5b3507", "#ffe7a0"] },
    { id: "holo", label: "Holo", m: "holo", s: "chrome", a: "#ff4fa3", sw: ["#ffd1f2", "#a58bff", "#3a2e8c", "#8ff0ff"] },
    { id: "voxel", label: "Voxel", vox: true, sw: ["#3a3d44", "#2b2e34", "#141518", "#e8442f"] },
    { id: "halftone", label: "Halftone", dots: true, sw: ["#ffffff", "#111114", "#ffffff", "#ff3d8b"] },
  ];
  const FIN = Object.fromEntries(FINISHES.map((x) => [x.id, x]));
  const ANGLES = [{ id: "flat", label: "Flat", v: [0, 0] }, { id: "left", label: "Left", v: [-0.6, 0.8] }, { id: "right", label: "Right", v: [0.6, 0.8] }, { id: "up", label: "Top", v: [0.55, -0.83] }];
  const ANG = Object.fromEntries(ANGLES.map((x) => [x.id, x.v]));
  const BGS = [
    { id: "studio", label: "Studio", css: "radial-gradient(circle at 50% 38%, #ffffff, #e9ecf0 55%, #cdd2d9)", dark: false },
    { id: "sky", label: "Sky", css: "linear-gradient(#3d8fe6, #a9cdf2 60%, #eef5fc)", dark: false },
    { id: "lilac", label: "Lilac", css: "radial-gradient(circle at 50% 40%, #f3eeff, #e2d8fd)", dark: false },
    { id: "cobalt", label: "Cobalt", css: "radial-gradient(circle at 50% 40%, #4362ff, #1f37cc 60%, #121f86)", dark: true },
    { id: "night", label: "Night", css: "radial-gradient(circle at 50% 38%, #2b2e38, #0b0c10)", dark: true },
    { id: "none", label: "Clear", css: "conic-gradient(#0000 25%, #8882 0 50%, #0000 0 75%, #8882 0) 0 0 / 12px 12px", dark: false },
  ];
  const BG = Object.fromEntries(BGS.map((x) => [x.id, x]));
  function bgSvg(id, pre) {
    const g = {
      studio: [`<radialGradient id="${pre}bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e9ecf0"/><stop offset="1" stop-color="#cdd2d9"/></radialGradient>`],
      sky: [`<linearGradient id="${pre}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d8fe6"/><stop offset=".6" stop-color="#a9cdf2"/><stop offset="1" stop-color="#eef5fc"/></linearGradient>`],
      lilac: [`<radialGradient id="${pre}bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#f3eeff"/><stop offset="1" stop-color="#e2d8fd"/></radialGradient>`],
      cobalt: [`<radialGradient id="${pre}bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#4362ff"/><stop offset=".6" stop-color="#1f37cc"/><stop offset="1" stop-color="#121f86"/></radialGradient>`],
      night: [`<radialGradient id="${pre}bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#2b2e38"/><stop offset="1" stop-color="#0b0c10"/></radialGradient>`],
    }[id];
    return g ? { def: g[0], rect: `<rect width="1024" height="1024" fill="url(#${pre}bg)"/>` } : { def: "", rect: "" };
  }

  // transform of a part: the illustration's rotation, then the part's own move / rotate / scale / mirror
  function tfOf(il, p) {
    const out = [], m = new DOMMatrix();
    if (il.rot) { out.push(`rotate(${il.rot} 128 128)`); m.translateSelf(128, 128).rotateSelf(il.rot).translateSelf(-128, -128); }
    if (p.x || p.y) { out.push(`translate(${p.x || 0} ${p.y || 0})`); m.translateSelf(p.x || 0, p.y || 0); }
    if (p.r || p.k) {
      const [ox, oy] = p.o || [128, 128];
      out.push(`translate(${ox} ${oy})${p.r ? ` rotate(${p.r})` : ""}${p.k ? ` scale(${p.k})` : ""} translate(${-ox} ${-oy})`);
      m.translateSelf(ox, oy); if (p.r) m.rotateSelf(p.r); if (p.k) m.scaleSelf(p.k, p.k); m.translateSelf(-ox, -oy);
    }
    if (p.fx) { out.push("matrix(-1 0 0 1 256 0)"); m.multiplySelf(new DOMMatrix([-1, 0, 0, 1, 256, 0])); }
    return { attr: out.length ? ` transform="${out.join(" ")}"` : "", m };
  }
  const depthOf = (il, ds) => Math.max(...il.parts.map((p) => (p.at || 0) + (p.z ?? 8))) * ds;
  function materialOf(fin, p) {
    if (p.m === "m") return METAL[fin.m];
    if (p.m === "s") return METAL[fin.s];
    if (p.m === "a") return enamel(fin.a);
    if (p.m === "d") return DARK;
    if (p.m === "w") return PEARL;
    return enamel(p.c || "#888888");
  }

  /* ---------- Render: lit metal (Chrome, Gold, Holo) ---------- */
  const DEF_LIGHT = [64, 30, 150];
  function renderMetal(il, o) {
    const fin = FIN[o.finish], v = ANG[o.angle], ds = o.angle === "flat" ? 0 : o.depth, pre = o.pre || "";
    const half = depthOf(il, ds) / 2, sh = [v[0] * half, v[1] * half];
    const L = o.light || DEF_LIGHT;
    const grads = new Map();
    const grad = (key, stops, x1, y1, x2, y2, user) => {
      const id = `${pre}${key}`;
      if (!grads.has(id)) grads.set(id, `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${user ? ' gradientUnits="userSpaceOnUse"' : ""}>${stops.map(([t, c]) => `<stop offset="${t}" stop-color="${c}"/>`).join("")}</linearGradient>`);
      return `url(#${id})`;
    };
    const off = (d) => `translate(${f(sh[0] - v[0] * d)} ${f(sh[1] - v[1] * d)})`;
    let defs = "", shadow = "", body = "";
    il.parts.forEach((p, i) => {
      const id = `${pre}p${i}`, tf = tfOf(il, p);
      defs += `<path id="${id}" d="${p.d}"${tf.attr}${p.eo ? ' fill-rule="evenodd"' : ""}/>`;
      const at = (p.at || 0) * ds, z = (p.z ?? 8) * ds, front = at + z;
      const op = p.op != null ? ` opacity="${p.op}"` : "";
      if (p.m === "g") {
        body += `<use href="#${id}" transform="${off(front)}" fill="${p.c}" filter="url(#${pre}glow)"/><use href="#${id}" transform="${off(front)}" fill="${tint(p.c, 0.5)}"/>`;
        return;
      }
      if (p.m === "u") { body += `<use href="#${id}" transform="${off(front)}" fill="${p.c}" opacity=".16"/>`; return; }
      const mat = materialOf(fin, p), key = (p.m === "e" ? "e" + p.c.slice(1) : p.m) + (p.m === "m" || p.m === "s" ? (p.m === "m" ? fin.m : fin.s) : "");
      const user = !!p.w;
      const fd = p.dir === "h" ? (user ? [0, 0, 256, 60] : [0, 0, 1, 0.22]) : user ? [0, 0, 70, 256] : [0, 0, 0.28, 1];
      const face = grad(`f${key}${p.dir || "v"}${user ? "u" : ""}`, mat.face, ...fd, user);
      if (z > 0.05) {
        const sd = user ? [128 - 128 * v[0], 128 - 128 * v[1], 128 + 128 * v[0], 128 + 128 * v[1]] : [0.5 - 0.5 * v[0], 0.5 - 0.5 * v[1], 0.5 + 0.5 * v[0], 0.5 + 0.5 * v[1]];
        const side = grad(`s${key}${o.angle}${user ? "u" : ""}`, [[0, mat.side[0]], [0.55, mat.side[1]], [1, mat.side[2]]], ...sd, user);
        const n = Math.max(2, Math.ceil(z / 0.75));
        let copies = "";
        for (let k = 0; k < n; k++) copies += `<use href="#${id}" transform="${off(at + (z * k) / n)}"/>`;
        body += user
          ? `<g fill="none" stroke="${side}" stroke-width="${p.w + 0.5}" stroke-linecap="round" stroke-linejoin="round"${op}>${copies}</g>`
          : `<g fill="${side}" stroke="${side}" stroke-width=".7" stroke-linejoin="round"${op}>${copies}</g>`;
        if (!p.op) shadow += `<use href="#${id}" transform="${off(at)}"${user ? ` fill="none" stroke="#000" stroke-width="${p.w}"` : ""}/>`;
      } else if (!p.op && p.at === 0) shadow += `<use href="#${id}" transform="${off(at)}"/>`;
      body += user
        ? `<use href="#${id}" transform="${off(front)}" fill="none" stroke="${face}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${pre}bev)"${op}/>`
        : `<use href="#${id}" transform="${off(front)}" fill="${face}" filter="url(#${pre}bev)"${op}/><use href="#${id}" transform="${off(front)}" fill="none" stroke="url(#${pre}rim)" stroke-width=".9"${op}/>`;
    });
    const bg = bgSvg(o.bg, pre);
    const filters = `
      <filter id="${pre}bev" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="b"/>
        <feSpecularLighting in="b" surfaceScale="3.2" specularConstant="1.1" specularExponent="26" lighting-color="#ffffff" result="s"><fePointLight x="${f(L[0])}" y="${f(L[1])}" z="${f(L[2])}"/></feSpecularLighting>
        <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
        <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3=".7" k4="0"/>
      </filter>
      <filter id="${pre}glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter>
      <filter id="${pre}shb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
      <linearGradient id="${pre}rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`;
    const shOp = o.bg === "none" ? 0.18 : BG[o.bg]?.dark ? 0.5 : 0.26;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 1024 1024"><defs>${bg.def}${filters}${[...grads.values()].join("")}${defs}</defs>${bg.rect}<g transform="translate(64 64) scale(3.5)"><g transform="translate(0 12)" filter="url(#${pre}shb)" opacity="${shOp}">${shadow}</g>${body}</g></svg>`;
  }

  /* ---------- Raster helpers for Voxel and Halftone ---------- */
  let meas;
  function bboxOf(p) {
    if (p._bb) return p._bb;
    if (!meas) { meas = document.createElementNS(NS, "svg"); meas.setAttribute("style", "position:absolute;width:0;height:0;visibility:hidden"); document.body.appendChild(meas); }
    const el = document.createElementNS(NS, "path");
    el.setAttribute("d", p.d);
    meas.appendChild(el);
    const b = el.getBBox();
    el.remove();
    return (p._bb = { x: b.x, y: b.y, w: Math.max(1, b.width), h: Math.max(1, b.height) });
  }
  const pathsOf = (il) => il._paths || (il._paths = il.parts.map((p) => { const { m } = tfOf(il, p); const path = new Path2D(); path.addPath(new Path2D(p.d), m); return { path, m, inv: m.inverse() }; }));
  const rasterCtx = () => { const c = document.createElement("canvas"); c.width = c.height = 256; return c.getContext("2d", { willReadFrequently: true }); };
  function paintPart(x, p, g, dx, dy, color) {
    x.setTransform(1, 0, 0, 1, dx, dy);
    x.fillStyle = x.strokeStyle = color;
    if (p.w) { x.lineWidth = p.w; x.lineCap = "round"; x.lineJoin = "round"; x.stroke(g.path); } else x.fill(g.path, p.eo ? "evenodd" : "nonzero");
  }
  // luminance of a material's face at band position t
  function bandLum(stops, t) {
    t = Math.max(0, Math.min(1, t));
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
      const [t0, c0] = stops[i - 1], [t1, c1] = stops[i], k = (t - t0) / (t1 - t0 || 1);
      return lumOf(c0) * (1 - k) + lumOf(c1) * k;
    }
    return lumOf(stops[stops.length - 1][1]);
  }

  /* ---------- Render: Voxel ---------- */
  const VOX = { m: "#2e3138", s: "#dca543", a: "#e8442f", d: "#141518", w: "#eff1f3" };
  function renderVoxel(il, o) {
    const v = ANG[o.angle], ds = o.angle === "flat" ? 0 : o.depth, N = 40, cs = 256 / N, step = ds ? 4.6 : 0;
    const x = rasterCtx(), geo = pathsOf(il);
    il.parts.forEach((p, i) => { if (p.m !== "u") paintPart(x, p, geo[i], 0, 0, `rgb(${i + 1},0,0)`); });
    const data = x.getImageData(0, 0, 256, 256).data;
    const cells = [];
    let maxH = 1;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const px = Math.floor(c * cs + cs / 2), py = Math.floor(r * cs + cs / 2), k = (py * 256 + px) * 4;
      if (data[k + 3] < 128 || !data[k]) continue;
      const p = il.parts[data[k] - 1];
      if (!p) continue;
      const col = VOX[p.m] || p.c || "#888888";
      const H = ds ? Math.max(1, Math.min(6, Math.round((((p.at || 0) + (p.z ?? 8)) / 7) * ds))) : 1;
      maxH = Math.max(maxH, H);
      cells.push({ x: c * cs, y: r * cs, col, H, glow: p.m === "g" });
    }
    const sh = [v[0] * maxH * step * 0.5, v[1] * maxH * step * 0.5];
    const rect = (cl) => cl.map((e) => `M${f(e.x)} ${f(e.y)}h${f(cs)}v${f(cs)}h${f(-cs)}Z`).join("");
    const tr = (d) => `translate(${f(sh[0] - v[0] * d)} ${f(sh[1] - v[1] * d)})`;
    const front = (col) => (lumOf(col) < 0.12 ? tint(col, 0.14) : col);
    const side = (col) => (lumOf(col) < 0.12 ? "#060607" : shade(col, 0.42));
    let body = "", defs = "";
    for (let k = 1; k <= maxH; k++) {
      const layer = cells.filter((e) => e.H >= k), byCol = new Map();
      layer.forEach((e) => (byCol.get(e.col) || byCol.set(e.col, []).get(e.col)).push(e));
      if (step) byCol.forEach((cl, col) => {
        const id = `vx${k}_${col.slice(1)}`;
        defs += `<path id="${id}" d="${rect(cl)}"/>`;
        let g = "";
        for (let j = 1; j <= 3; j++) g += `<use href="#${id}" transform="${tr((k - 1) * step + (step * j) / 3)}"/>`;
        body += `<g fill="${side(col)}" stroke="${side(col)}" stroke-width=".5">${g}</g><use href="#${id}" transform="${tr(k * step)}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".45"/>`;
      });
      const tops = new Map();
      cells.filter((e) => e.H === k).forEach((e) => (tops.get(e.col) || tops.set(e.col, []).get(e.col)).push(e));
      tops.forEach((cl, col) => {
        body += `<path d="${rect(cl)}" transform="${tr(k * step)}" fill="${front(col)}" stroke="#000" stroke-opacity=".26" stroke-width=".45"${cl[0].glow ? ` filter="url(#vglow)"` : ""}/>`;
      });
    }
    const bg = bgSvg(o.bg, "");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 1024 1024"><defs>${bg.def}<filter id="vglow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>${defs}</defs>${bg.rect}<g transform="translate(64 64) scale(3.5)" shape-rendering="crispEdges">${body}</g></svg>`;
  }

  /* ---------- Render: Halftone ---------- */
  function renderHalftone(il, o) {
    const v = ANG[o.angle], ds = o.angle === "flat" ? 0 : o.depth;
    const half = depthOf(il, ds) / 2, sh = [v[0] * half, v[1] * half];
    const x = rasterCtx(), geo = pathsOf(il);
    il.parts.forEach((p, i) => {
      if (p.m === "u") return;
      const at = (p.at || 0) * ds, z = (p.z ?? 8) * ds;
      if (z > 0.05 && p.m !== "g") { const n = Math.max(2, Math.ceil(z)); for (let k = 0; k < n; k++) paintPart(x, p, geo[i], sh[0] - v[0] * (at + (z * k) / n), sh[1] - v[1] * (at + (z * k) / n), `rgb(${i + 1},60,${((i + 1) * 67) % 251})`); }
      paintPart(x, p, geo[i], sh[0] - v[0] * (at + z), sh[1] - v[1] * (at + z), `rgb(${i + 1},255,${((i + 1) * 67) % 251})`);
    });
    const data = x.getImageData(0, 0, 256, 256).data;
    const dark = BG[o.bg]?.dark, ink = dark ? "#f4f4f6" : "#111114", pink = "#ff3d8b";
    const fin = FIN.chrome, pitch = 4.4;
    let dotsInk = "", dotsPink = "";
    for (let yy = pitch / 2; yy < 256; yy += pitch) for (let xx = pitch / 2; xx < 256; xx += pitch) {
      // an anti-aliased pixel between two parts carries a blended id: the blue checksum rejects it
      let k = -1;
      for (const [ox, oy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const kk = (Math.min(255, Math.max(0, Math.floor(yy) + oy)) * 256 + Math.min(255, Math.max(0, Math.floor(xx) + ox))) * 4;
        if (data[kk + 3] > 200 && data[kk] && data[kk + 2] === (data[kk] * 67) % 251 && (data[kk + 1] === 255 || data[kk + 1] === 60)) { k = kk; break; }
      }
      if (k < 0) continue;
      const i = data[k] - 1, p = il.parts[i];
      if (!p) continue;
      const isFace = data[k + 1] > 128;
      if ((p.m === "a" || p.m === "g") && isFace) { dotsPink += C(xx, yy, pitch * 0.62); continue; }
      let L;
      if (!isFace) L = 0.2;
      else {
        const at = (p.at || 0) * ds, z = (p.z ?? 8) * ds;
        const lp = geo[i].inv.transformPoint(new DOMPoint(xx - (sh[0] - v[0] * (at + z)), yy - (sh[1] - v[1] * (at + z))));
        const bb = bboxOf(p), tx = (lp.x - bb.x) / bb.w, ty = (lp.y - bb.y) / bb.h;
        const t = p.dir === "h" ? tx * 0.82 + ty * 0.18 : ty * 0.8 + tx * 0.2;
        L = bandLum(materialOf(fin, p).face, t);
      }
      if (dark) L = 1 - L;
      const r = pitch * 0.62 * Math.sqrt(Math.max(0, 1 - L * 0.8));
      if (r > 0.35) dotsInk += C(xx, yy, r);
    }
    const bg = o.bg === "studio" ? { def: "", rect: `<rect width="1024" height="1024" fill="#ffffff"/>` } : bgSvg(o.bg, "");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 1024 1024"><defs>${bg.def}</defs>${bg.rect}<g transform="translate(64 64) scale(3.5)"><path d="${dotsInk}" fill="${ink}"/><path d="${dotsPink}" fill="${pink}"/></g></svg>`;
  }

  function render(il, o) {
    o = Object.assign({ finish: "chrome", angle: "right", depth: 1, bg: "studio", size: 1024 }, o);
    if (FIN[o.finish].vox) return renderVoxel(il, o);
    if (FIN[o.finish].dots) return renderHalftone(il, o);
    return renderMetal(il, o);
  }

  window.GlossLineIllustrations = { ILL, render, FINISHES, ANGLES, BGS };

  /* ---------- The Illustrations section ---------- */
  const view = $("#illustrations");
  if (!view || !window.GLSections) return;
  const CATS = [["all", "All"], ["blades", "Blades"], ["shrine", "Shrine"], ["street", "Neon & street"], ["craft", "Craft"], ["food", "Food"], ["nature", "Nature"]];
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem("gl.ill." + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("gl.ill." + k, JSON.stringify(v)); } catch {} } };
  const st = { finish: store.get("finish", "chrome"), angle: store.get("angle", "right"), bg: store.get("bg", "studio"), cat: "all", q: "", sel: null, fmt: "png", size: 4096 };
  if (!FIN[st.finish]) st.finish = "chrome";
  if (!ANG[st.angle]) st.angle = "right";
  if (!BG[st.bg]) st.bg = "studio";
  const uri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  // cards show a bitmap made once per look, loaded as they scroll into view
  const keyOf = (il) => `il|${il.id}|${st.finish}|${st.angle}|${st.bg}`;
  function loadCard(card) {
    const il = ILL.find((x) => x.id === card.dataset.ilId), k = keyOf(il);
    if (card.dataset.have === k) return;
    card.dataset.want = k;
    const look = { finish: st.finish, angle: st.angle, bg: st.bg, size: 400 };
    GLRaster.bitmap(k, () => render(il, look), { alive: () => card.isConnected && card.dataset.want === k }).then((url) => {
      if (!url || card.dataset.want !== k) return;
      $("img", card).src = url;
      card.dataset.have = k;
    });
  }
  let io;
  const near = new Set(); // cards in or near the viewport
  // the big view keeps its own finish, angle, depth, background and light for each piece:
  // editing one never touches the grid or the other pieces
  let lb = null;
  const itemKey = (id) => "item." + id;
  const lbFor = (id) => Object.assign({ finish: st.finish, angle: st.angle, depth: 1, bg: st.bg, light: null }, store.get(itemKey(id), null) || {});
  const saveLb = () => store.set(itemKey(st.sel), lb);
  const glyph = (ps) => `<svg class="g" viewBox="0 0 128 128" aria-hidden="true">${ps.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const G = { search: ["M20 56A36 36 0 1 0 92 56A36 36 0 1 0 20 56Z", "M83 83L108 108"], download: ["M64 18V80", "M38 56L64 82L90 56", "M24 108H104"], close: ["M36 36L92 92", "M92 36L36 92"] };
  const finSw = (x) => `--a:${x.sw[0]};--b:${x.sw[1]};--c:${x.sw[2]};--d:${x.sw[3]}`;

  let built = false;
  function build() {
    built = true;
    view.innerHTML = `
      <div class="gx-scroll il-scroll">
        <header class="sec-head">
          <div class="eyebrow bz rise" style="--d:0"><span class="bz-in"><span class="eyebrow-mark"></span><span>Illustrations</span><span class="eyebrow-sep"></span><span class="eyebrow-dim">${ILL.length} pieces</span></span></div>
          <h1 class="headline rise" style="--d:1">
            <span class="h-main">Japan in <span class="h-chip" aria-hidden="true"><img alt="" src="${uri(render(ILL.find((x) => x.id === "shuriken"), { finish: "chrome", angle: "right", bg: "none", size: 160 }))}"></span> metal.</span>
            <span class="h-sub">Five finishes, real depth.</span>
          </h1>
        </header>
        <div class="gx-bar il-bar">
          <div class="seg gx-seg" data-il="finish" role="radiogroup" aria-label="Finish"><span class="thumb"></span>${FINISHES.map((x) => `<button data-v="${x.id}">${x.label}</button>`).join("")}</div>
          <div class="seg gx-seg sm" data-il="angle" role="radiogroup" aria-label="Angle"><span class="thumb"></span>${ANGLES.map((x) => `<button data-v="${x.id}">${x.label}</button>`).join("")}</div>
          <div class="il-bgs" role="radiogroup" aria-label="Background">${BGS.map((b) => `<button class="il-bg" data-bg="${b.id}" title="${b.label}" aria-label="${b.label}" style="background:${b.css}"></button>`).join("")}</div>
          <label class="gx-search"><span>${glyph(G.search)}</span><input type="search" placeholder="Search katana, luck, neon…" aria-label="Search illustrations" id="ilQ"></label>
        </div>
        <div class="il-cats" role="tablist" aria-label="Category">${CATS.map(([id, l]) => `<button data-cat="${id}" role="tab">${l}</button>`).join("")}</div>
        <div class="gx-grid il-grid" id="ilGrid" role="list"></div>
        <p class="gx-empty" id="ilEmpty" hidden>Nothing matches that. Try “luck”, “neon” or “food”.</p>
      </div>
      <div class="gx-lb il-lb" id="ilLb" hidden></div>`;
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { near.add(e.target); loadCard(e.target); } else near.delete(e.target); }), { root: $(".il-scroll", view), rootMargin: "600px 0px" });
    sync();
    renderGrid(true);
  }

  function list() {
    const qq = st.q.trim().toLowerCase();
    return ILL.filter((il) => (st.cat === "all" || il.cat === st.cat) && (!qq || `${il.name} ${il.jp} ${il.meaning} ${il.id} ${il.cat}`.toLowerCase().includes(qq)));
  }
  function renderGrid(animate) {
    const items = list();
    $("#ilGrid").innerHTML = items.map((il, k) => `
      <button class="gx-card il-card${animate ? " rise" : ""}" role="listitem" data-il-id="${il.id}" style="--d:${Math.min(k, 20)}">
        <span class="gx-art il-art"><img alt="" draggable="false" onload="this.classList.add('on')"><i class="il-sheen"></i></span>
        <span class="gx-meta"><b>${esc(il.name)} <em lang="ja">${esc(il.jp)}</em></b><i>${esc(il.meaning)}</i></span>
      </button>`).join("");
    $("#ilEmpty").hidden = items.length > 0;
    $$(".il-card", view).forEach((c) => io.observe(c));
  }
  function syncSeg(seg, val) {
    const btns = $$("button", seg), i = btns.findIndex((b) => b.dataset.v === val);
    seg.style.setProperty("--n", btns.length);
    seg.style.setProperty("--i", Math.max(0, i));
    btns.forEach((b, k) => b.setAttribute("aria-checked", k === i));
  }
  function sync() {
    syncSeg($('[data-il="finish"]', view), st.finish);
    syncSeg($('[data-il="angle"]', view), st.angle);
    $$("[data-bg]", view).forEach((b) => b.setAttribute("aria-pressed", b.dataset.bg === st.bg));
    $$("[data-cat]", view).forEach((b) => b.setAttribute("aria-selected", b.dataset.cat === st.cat));
  }
  function setOpt(key, v) {
    if (st[key] === v) return;
    st[key] = v;
    store.set(key, v);
    sync();
    // re-observe: visible cards reload now, the rest when they scroll into view
    near.forEach((c) => c.isConnected ? loadCard(c) : near.delete(c));
  }

  /* ---------- Lightbox: live light, angle, depth, export ---------- */
  const SIZES = [[1024, "1K"], [2048, "2K"], [4096, "4K"]];
  const opts = (size) => ({ finish: lb.finish, angle: lb.angle, depth: lb.depth, bg: lb.bg, size, light: lb.light });
  function openLightbox(id, from) {
    st.sel = id;
    lb = lbFor(id);
    const box = $("#ilLb");
    box.hidden = false;
    renderLightbox();
    requestAnimationFrame(() => box.classList.add("open"));
    const img = from && $("img", from), to = $(".il-stage", box);
    if (img && to && !reduce.matches) {
      const a = img.getBoundingClientRect(), b = to.getBoundingClientRect();
      to.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 560, easing: EASE });
    }
    history.replaceState(null, "", "#illustrations/" + id);
  }
  function closeLightbox() {
    const box = $("#ilLb");
    if (!box || box.hidden) return;
    box.classList.remove("open");
    st.sel = null;
    setTimeout(() => { if (!st.sel) box.hidden = true; }, reduce.matches ? 0 : 320);
    history.replaceState(null, "", "#illustrations");
  }
  function stageSvg(il) {
    return render(il, Object.assign(opts(1024), { pre: "ilx-" })).replace(/ width="1024" height="1024"/, ' width="100%" height="100%"');
  }
  function renderLightbox() {
    const il = ILL.find((x) => x.id === st.sel);
    if (!il) return;
    const box = $("#ilLb"), idx = ILL.indexOf(il), lit = !FIN[lb.finish].vox && !FIN[lb.finish].dots;
    box.innerHTML = `
      <div class="gx-lb-scrim" data-close></div>
      <div class="gx-lb-card bz" role="dialog" aria-label="${esc(il.name)}"><div class="bz-in">
        <div class="gx-lb-art il-lb-art${lb.bg === "none" ? " clear" : ""}" style="background:${lb.bg === "none" ? "" : BG[lb.bg].css}">
          <div class="il-stage">${stageSvg(il)}</div><i class="il-glint"></i>
          ${lit ? `<span class="il-hint">Move to light it</span>` : ""}
        </div>
        <div class="gx-lb-side">
          <div class="gx-lb-h"><div><h2>${esc(il.name)} <em lang="ja">${esc(il.jp)}</em></h2><p>${esc(il.meaning)}${store.get(itemKey(il.id), null) ? ` · <button class="gx-reset" data-act="reset">Reset look</button>` : ""}</p></div><button class="gx-x" data-close aria-label="Close">${glyph(G.close)}</button></div>
          <div class="gx-label">Finish</div>
          <div class="seg gx-seg full" data-lb="finish"><span class="thumb"></span>${FINISHES.map((x) => `<button data-v="${x.id}">${x.label}</button>`).join("")}</div>
          <div class="gx-label">Angle</div>
          <div class="seg gx-seg full" data-lb="angle"><span class="thumb"></span>${ANGLES.map((x) => `<button data-v="${x.id}">${x.label}</button>`).join("")}</div>
          <div class="gx-label il-depth-l">Depth <output>${Math.round(lb.depth * 100)}%</output></div>
          <input class="il-range" type="range" min="0.4" max="2" step="0.05" value="${lb.depth}" data-depth ${lb.angle === "flat" ? "disabled" : ""} aria-label="Depth">
          <div class="gx-label">Background</div>
          <div class="il-bgs wide">${BGS.map((b) => `<button class="il-bg" data-lbbg="${b.id}" aria-pressed="${b.id === lb.bg}" title="${b.label}" aria-label="${b.label}" style="background:${b.css}"></button>`).join("")}</div>
          <div class="gx-label">Export</div>
          <div class="seg gx-seg full" data-lb="fmt"><span class="thumb"></span><button data-v="png">PNG</button><button data-v="svg">SVG</button></div>
          <div class="gx-sizes${st.fmt === "svg" ? " off" : ""}">${SIZES.map(([n, l]) => `<button data-size="${n}" aria-pressed="${st.size === n}"><b>${l}</b><span>${n} px</span></button>`).join("")}</div>
          <button class="gx-go" data-act="download">${glyph(G.download)}<span>Download ${st.fmt === "svg" ? "SVG" : `${SIZES.find(([n]) => n === st.size)[1]} PNG`}</span></button>
          <div class="gx-nav"><button data-step="-1" ${idx ? "" : "disabled"}>← ${esc(ILL[idx - 1]?.name || "")}</button><button data-step="1" ${idx < ILL.length - 1 ? "" : "disabled"}>${esc(ILL[idx + 1]?.name || "")} →</button></div>
        </div>
      </div></div>`;
    const vals = { finish: lb.finish, angle: lb.angle, fmt: st.fmt };
    $$("[data-lb]", box).forEach((seg) => syncSeg(seg, vals[seg.dataset.lb]));
  }
  function refreshStage() {
    const il = ILL.find((x) => x.id === st.sel), s = $("#ilLb .il-stage");
    if (il && s) s.innerHTML = stageSvg(il);
  }
  // the piece tilts and a glint follows the pointer at once (cheap CSS); the real metal light,
  // which re-runs the SVG lighting filter, moves once the pointer rests for a moment
  let raf = 0, relight = 0;
  function onStageMove(e) {
    const art = e.target.closest(".il-lb-art");
    if (!art) return;
    const b = art.getBoundingClientRect(), nx = (e.clientX - b.left) / b.width, ny = (e.clientY - b.top) / b.height;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      art.style.setProperty("--mx", `${f(nx * 100)}%`);
      art.style.setProperty("--my", `${f(ny * 100)}%`);
      const s = $(".il-stage", art);
      if (s && !reduce.matches) s.style.transform = `perspective(900px) rotateY(${f((nx - 0.5) * 10)}deg) rotateX(${f((0.5 - ny) * 10)}deg)`;
      art.classList.add("lit");
    });
    clearTimeout(relight);
    relight = setTimeout(() => {
      if (!lb) return;
      lb.light = [-40 + nx * 336, -50 + ny * 336, 150];
      $$("#ilLb fePointLight").forEach((l) => { l.setAttribute("x", f(lb.light[0])); l.setAttribute("y", f(lb.light[1])); });
    }, 140);
  }
  function onStageLeave(e) {
    const s = e.target.closest?.(".il-lb-art") && $(".il-stage", e.target);
    if (s) s.style.transform = "";
  }

  async function download(btn) {
    const il = ILL.find((x) => x.id === st.sel);
    if (!il || btn.classList.contains("busy")) return;
    btn.classList.add("busy");
    const name = `${il.id}-${lb.finish}-${lb.angle}`;
    try {
      let blob;
      if (st.fmt === "svg") blob = new Blob([render(il, opts(1024))], { type: "image/svg+xml" });
      else {
        const img = new Image();
        img.src = uri(render(il, opts(st.size)));
        await img.decode();
        const c = document.createElement("canvas");
        c.width = c.height = st.size;
        c.getContext("2d").drawImage(img, 0, 0, st.size, st.size);
        blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), "image/png"));
      }
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${name}${st.fmt === "png" ? "-" + st.size : ""}.${st.fmt}` });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      btn.classList.add("done");
      $("span", btn).textContent = "Downloaded";
      setTimeout(() => { btn.classList.remove("busy", "done"); if (st.sel) $("span", btn).textContent = `Download ${st.fmt === "svg" ? "SVG" : `${SIZES.find(([n]) => n === st.size)[1]} PNG`}`; }, 1400);
    } catch (err) {
      console.error(err);
      btn.classList.remove("busy");
      $("span", btn).textContent = "Export failed, try again";
    }
  }

  /* ---------- Card tilt + sheen ---------- */
  view.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (e.target.closest(".il-lb-art")) { onStageMove(e); return; }
    const art = e.target.closest(".il-art");
    if (!art) return;
    const b = art.getBoundingClientRect(), nx = (e.clientX - b.left) / b.width, ny = (e.clientY - b.top) / b.height;
    art.style.setProperty("--rx", `${f((0.5 - ny) * 12)}deg`);
    art.style.setProperty("--ry", `${f((nx - 0.5) * 12)}deg`);
    art.style.setProperty("--mx", `${f(nx * 100)}%`);
    art.style.setProperty("--my", `${f(ny * 100)}%`);
  });
  view.addEventListener("pointerout", (e) => {
    const art = e.target.closest?.(".il-art");
    if (art && !art.contains(e.relatedTarget)) { art.style.removeProperty("--rx"); art.style.removeProperty("--ry"); }
    if (e.target.closest?.(".il-lb-art") && !e.target.closest(".il-lb-art").contains(e.relatedTarget)) onStageLeave({ target: e.target.closest(".il-lb-art") });
  });

  /* ---------- Events ---------- */
  view.addEventListener("click", (e) => {
    const t = e.target;
    const seg = t.closest("[data-il] button");
    if (seg) { setOpt(seg.closest("[data-il]").dataset.il, seg.dataset.v); return; }
    const bgb = t.closest("[data-bg]");
    if (bgb) { setOpt("bg", bgb.dataset.bg); return; }
    const cat = t.closest("[data-cat]");
    if (cat) { st.cat = cat.dataset.cat; sync(); renderGrid(true); return; }
    const card = t.closest(".il-card");
    if (card) { openLightbox(card.dataset.ilId, card); return; }
    if (t.closest("[data-close]")) { closeLightbox(); return; }
    const lbs = t.closest("[data-lb] button");
    if (lbs) {
      const key = lbs.closest("[data-lb]").dataset.lb;
      if (key === "fmt") st.fmt = lbs.dataset.v; else { lb[key] = lbs.dataset.v; saveLb(); }
      renderLightbox();
      return;
    }
    const lbg = t.closest("[data-lbbg]");
    if (lbg) { lb.bg = lbg.dataset.lbbg; saveLb(); renderLightbox(); return; }
    if (t.closest('[data-act="reset"]')) { store.set(itemKey(st.sel), null); lb = lbFor(st.sel); renderLightbox(); return; }
    const sz = t.closest("[data-size]");
    if (sz) { st.size = +sz.dataset.size; st.fmt = "png"; renderLightbox(); return; }
    const stp = t.closest("[data-step]");
    if (stp) { step(+stp.dataset.step); return; }
    const go = t.closest('[data-act="download"]');
    if (go) download(go);
  });
  function step(d) {
    const i = ILL.findIndex((x) => x.id === st.sel) + d;
    if (!ILL[i]) return;
    st.sel = ILL[i].id;
    lb = lbFor(st.sel);
    renderLightbox();
    history.replaceState(null, "", "#illustrations/" + st.sel);
  }
  view.addEventListener("input", (e) => {
    if (e.target.id === "ilQ") { st.q = e.target.value; renderGrid(false); return; }
    if (e.target.matches("[data-depth]")) {
      lb.depth = +e.target.value;
      $(".il-depth-l output", view).textContent = Math.round(lb.depth * 100) + "%";
      clearTimeout(depthT);
      depthT = setTimeout(refreshStage, 70);
    }
  });
  let depthT = 0;
  view.addEventListener("change", (e) => { if (e.target.matches("[data-depth]")) { saveLb(); refreshStage(); renderLightboxHead(); } });
  function renderLightboxHead() {
    const p = $("#ilLb .gx-lb-h p"), il = ILL.find((x) => x.id === st.sel);
    if (p && il) p.innerHTML = `${esc(il.meaning)} · <button class="gx-reset" data-act="reset">Reset look</button>`;
  }
  document.addEventListener("keydown", (e) => {
    if (window.GLSections?.current() !== "illustrations") return;
    const typing = e.target.matches?.("input[type=search], textarea");
    if (e.key === "Escape") { e.stopImmediatePropagation(); if (st.sel) closeLightbox(); else GLSections.show("icons"); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); e.stopImmediatePropagation(); $("#ilQ")?.focus(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); e.stopImmediatePropagation(); $("#ilQ")?.focus(); return; }
    if (st.sel && !typing && !e.target.matches?.("input[type=range]") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.stopImmediatePropagation(); step(e.key === "ArrowRight" ? 1 : -1); }
  }, true);

  window.GLSections.register("illustrations", {
    el: view,
    onShow: () => { if (!built) build(); },
    onHash: (rest) => { if (rest[0] && ILL.some((x) => x.id === rest[0])) openLightbox(rest[0]); },
  });
})();

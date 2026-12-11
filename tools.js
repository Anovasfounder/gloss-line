/* GlossLine Tools · Mockup studio. No dependencies.
   A template is { id, name, w, h, tools, fields, render(v, { transparent }) }.
   Each field names the dock tool that edits it (text, background, colours, elements, media).
   Every element a field controls carries data-f="<field id>": tapping it on the canvas opens
   that field's tool. The editor, history, autosave and export are generic. */
(() => {
  const D = window.GLOSSLINE_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.32,.72,0,1)", SPRING = "cubic-bezier(.34,1.4,.64,1)";

  /* ---------- Glyphs (GlossLine line grammar on the 128 grid) ---------- */
  const G = {
    close: ["M36 36L92 92", "M92 36L36 92"],
    undo: ["M40 52H82A26 26 0 0 1 82 104H52", "M58 30L36 52L58 74"],
    redo: ["M88 52H46A26 26 0 0 0 46 104H76", "M70 30L92 52L70 74"],
    download: ["M64 18V80", "M38 56L64 82L90 56", "M24 108H104"],
    text: ["M28 30H100", "M64 30V102", "M46 102H82"],
    bg: ["M40 22H88A20 20 0 0 1 108 42V86A20 20 0 0 1 88 106H40A20 20 0 0 1 20 86V42A20 20 0 0 1 40 22Z", "M22 94L48 70C52 66 56 66 60 70L76 86", "M70 80L80 72C84 68 88 68 92 72L106 86"],
    colours: ["M64 18A46 46 0 1 0 64 110C72 110 76 104 72 96C68 88 74 82 82 82H94A16 16 0 0 0 110 66C110 40 90 18 64 18Z", "M40 58V58", "M56 38V38", "M80 38V38"],
    elements: ["M24 24H56V56H24Z", "M88 22L106 54H70Z", "M72 88A16 16 0 1 0 104 88A16 16 0 1 0 72 88Z", "M24 72L56 104", "M56 72L24 104"],
    media: ["M40 22H88A20 20 0 0 1 108 42V86A20 20 0 0 1 88 106H40A20 20 0 0 1 20 86V42A20 20 0 0 1 40 22Z", "M64 46V82", "M46 64H82"],
    upload: ["M64 80V20", "M40 42L64 18L88 42", "M24 86V96A12 12 0 0 0 36 108H92A12 12 0 0 0 104 96V86"],
    trash: ["M24 34H104", "M50 34V24H78V34", "M34 34L40 104H88L94 34"],
    check: ["M28 66L52 90L100 38"],
    reset: ["M24 64A40 40 0 1 0 40 32", "M40 12V32H20"],
    sparkle: ["M64 16C68 44 84 60 112 64C84 68 68 84 64 112C60 84 44 68 16 64C44 60 60 44 64 16Z"],
    pen: ["M22 106L32 76L88 20L108 40L52 96Z", "M78 30L98 50"],
    clip: ["M84 40V86A20 20 0 0 1 44 86V34A14 14 0 0 1 72 34V84A6 6 0 0 1 60 84V44"],
    ribbon: ["M40 18H88V110L64 92L40 110Z"],
    badge: ["M40 24H88A16 16 0 0 1 104 40V88A16 16 0 0 1 88 104H40A16 16 0 0 1 24 88V40A16 16 0 0 1 40 24Z", "M50 82L64 46L78 82", "M55 70H73"],
    hex: ["M64 14L106 38V90L64 114L22 90V38Z"],
    curl: ["M20 40H92A16 16 0 0 1 92 72H36", "M20 40V96H108"],
    grid: ["M24 24H104V104H24Z", "M50 24V104", "M78 24V104", "M24 50H104", "M24 78H104"],
    ruler: ["M20 44H108V84H20Z", "M36 44V58", "M52 44V64", "M68 44V58", "M84 44V64"],
    charm: ["M64 14V40", "M40 72A24 24 0 1 0 88 72A24 24 0 1 0 40 72Z"],
    crayon: ["M30 98L84 44L98 58L44 112H30Z", "M84 44L94 22L106 34L98 58"],
  };
  const glyph = (n) => `<svg class="g" viewBox="0 0 128 128" aria-hidden="true">${(G[n] || G.sparkle).map((d) => `<path d="${d}"/>`).join("")}</svg>`;

  /* ---------- Colour helpers ---------- */
  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, t) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
  const SWATCHES = ["#ffffff", "#f5f4f8", "#111114", "#7b3cc9", "#5b2cff", "#3a3cf2", "#1e7bff", "#2ee6d6", "#22c55e", "#b6ff3a",
    "#ffd24a", "#ff9a1f", "#ff4f2b", "#e8289f", "#f24fe3", "#ff7ab8", "#8f1838", "#241f6e", "#c9b2ff", "#cdbfff"];
  const GRADIENTS = [["#f24fe3", "#b616b3"], ["#7c5cff", "#2a1b8f"], ["#ff9a3c", "#ff3d77"], ["#2ee6d6", "#1e3fbf"], ["#b6ff3a", "#00a86b"],
    ["#ffd24a", "#ff6b1a"], ["#0f0f14", "#2a2a3a"], ["#fdfcfb", "#e2d1c3"], ["#ff7ab8", "#7b3cc9"], ["#3a3cf2", "#e8289f"]];

  /* ---------- Fonts for text layers (system fonts, so exports match) ---------- */
  const FONTS = {
    marker: { label: "Marker", stack: "'Bradley Hand', 'Segoe Print', 'Chalkboard SE', 'Comic Sans MS', cursive", weight: 700 },
    script: { label: "Script", stack: "'Snell Roundhand', 'Segoe Script', 'Brush Script MT', cursive", weight: 700 },
    chalk: { label: "Chalk", stack: "'Chalkduster', 'Chalkboard SE', 'Comic Sans MS', cursive", weight: 400 },
    clean: { label: "Clean", stack: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif", weight: 700 },
    heavy: { label: "Heavy", stack: "-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif", weight: 900 },
    serif: { label: "Serif", stack: "'New York', 'Iowan Old Style', Georgia, serif", weight: 700 },
    mono: { label: "Mono", stack: "'SF Mono', Menlo, Consolas, monospace", weight: 700 },
  };
  const FONT_OPTS = Object.entries(FONTS).map(([id, f]) => [id, f.label]);

  /* ============================================================
     Template: Showreel. A vector recreation of the reference layout,
     drawn in the reference's own 736 x 575 units and scaled to 2048 x 1600.
     ============================================================ */
  const K = 2048 / 736;
  function rhex(cx, cy, r, round = 6) {
    const pts = Array.from({ length: 6 }, (_, i) => { const a = ((i * 60 - 90) * Math.PI) / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
    let d = "";
    pts.forEach((c, i) => {
      const p = pts[(i + 5) % 6], q = pts[(i + 1) % 6];
      const l = Math.hypot(c[0] - p[0], c[1] - p[1]), k = round / l;
      const a = [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k], b = [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k];
      d += `${i ? "L" : "M"}${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    });
    return d + "Z";
  }
  const textEl = (v, id, x, y, base, rot, extra = "") => {
    const fnt = FONTS[v[id + "Font"]] || FONTS.marker, size = (base * (v[id + "Size"] || 100)) / 100;
    return `<text data-f="${id}" x="${x}" y="${y}" text-anchor="middle" font-family="${esc(fnt.stack)}" font-weight="${fnt.weight}" font-size="${size.toFixed(1)}"` +
      ` fill="${v[id + "Color"]}" transform="rotate(${rot} ${x} ${y})"${extra}>${esc(v[id])}</text>`;
  };

  const SHOWREEL = {
    id: "showreel", name: "Showreel 2026", w: 2048, h: 1600, tag: "Cover",
    tools: ["text", "background", "colours", "elements", "media"],
    fields: [
      { id: "title", type: "text", tool: "text", label: "Title", value: "Showreel" },
      { id: "titleFont", type: "font", value: "marker" }, { id: "titleColor", type: "color", value: "#6b2fc4" }, { id: "titleSize", type: "range", value: 100 },
      { id: "year", type: "text", tool: "text", label: "Year", value: "2026" },
      { id: "yearFont", type: "font", value: "marker" }, { id: "yearColor", type: "color", value: "#5e28b0" }, { id: "yearSize", type: "range", value: 100 },
      { id: "badge", type: "text", tool: "text", label: "Badge", value: "Ae" },
      { id: "badgeFont", type: "font", value: "clean" }, { id: "badgeColor", type: "color", value: "#cdbfff" }, { id: "badgeSize", type: "range", value: 100 },

      { id: "bgType", type: "select", tool: "background", label: "Style", value: "gradient", options: [["gradient", "Gradient"], ["solid", "Solid"], ["photo", "Photo"]] },
      { id: "bgA", type: "color", tool: "background", label: "Main", value: "#f24fe3" },
      { id: "bgB", type: "color", tool: "background", label: "Edge", value: "#b616b3" },
      { id: "bgPhoto", type: "image", tool: "background", label: "Photo" },

      { id: "board1", type: "color", tool: "colours", label: "Board", value: "#3a3cf2" },
      { id: "board2", type: "color", tool: "colours", label: "Board glow", value: "#7d2fe3" },
      { id: "curl", type: "color", tool: "colours", label: "Curled sheet", value: "#d653e8" },
      { id: "paper", type: "color", tool: "colours", label: "Paper", value: "#f6f5fa" },
      { id: "gridColor", type: "color", tool: "colours", label: "Grid lines", value: "#c3c8e0" },
      { id: "pen", type: "color", tool: "colours", label: "Pen", value: "#e8289f" },
      { id: "binder", type: "color", tool: "colours", label: "Clip", value: "#8f1838" },
      { id: "ribbon", type: "color", tool: "colours", label: "Ribbon", value: "#f262a8" },
      { id: "badgeBg", type: "color", tool: "colours", label: "Badge", value: "#241f6e" },
      { id: "hexBg", type: "color", tool: "colours", label: "Logo badge", value: "#16205e" },

      { id: "showCurl", type: "toggle", tool: "elements", label: "Curled sheet", icon: "curl", value: true },
      { id: "showPen", type: "toggle", tool: "elements", label: "Pen", icon: "pen", value: true },
      { id: "showPaperclip", type: "toggle", tool: "elements", label: "Paperclip", icon: "clip", value: true },
      { id: "showBinder", type: "toggle", tool: "elements", label: "Clip & charm", icon: "charm", value: true },
      { id: "showBadge", type: "toggle", tool: "elements", label: "Badge", icon: "badge", value: true },
      { id: "showHex", type: "toggle", tool: "elements", label: "Logo badge", icon: "hex", value: true },
      { id: "showRibbon", type: "toggle", tool: "elements", label: "Ribbon", icon: "ribbon", value: true },
      { id: "showGrid", type: "toggle", tool: "elements", label: "Grid", icon: "grid", value: true },
      { id: "showRuler", type: "toggle", tool: "elements", label: "Ruler marks", icon: "ruler", value: true },
      { id: "crayon", type: "toggle", tool: "elements", label: "Crayon texture", icon: "crayon", value: true },

      { id: "logo", type: "image", tool: "media", label: "Logo", hint: "Shown in the hexagon badge" },
      { id: "charm", type: "image", tool: "media", label: "Sticker", hint: "Hangs from the clip. Transparent PNGs look best" },
    ],
    render(v, o = {}) {
      const P = "M96 238H632L627 518Q626 528 616 528L70 511Q50 509 53 490Q68 360 96 238Z"; // the grid paper
      const silver = `<linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9ccd6"/><stop offset="1" stop-color="#7d8190"/></linearGradient>`;
      const gold = `<linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#e3b448"/><stop offset="1" stop-color="#8f6416"/></linearGradient>`;
      let d = silver + gold +
        `<radialGradient id="bgr" cx=".45" cy=".42" r=".75"><stop offset="0" stop-color="${v.bgA}"/><stop offset=".6" stop-color="${mix(v.bgA, v.bgB, 0.45)}"/><stop offset="1" stop-color="${v.bgB}"/></radialGradient>` +
        `<linearGradient id="brd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${v.board1}"/><stop offset=".55" stop-color="${mix(v.board1, v.board2, 0.6)}"/><stop offset="1" stop-color="${v.board2}"/></linearGradient>` +
        `<linearGradient id="roll" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(v.board2, "#ffffff", 0.18)}"/><stop offset=".35" stop-color="${v.board2}"/><stop offset="1" stop-color="${mix(v.board2, "#000000", 0.45)}"/></linearGradient>` +
        `<pattern id="bgrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width=".8"/></pattern>` +
        `<pattern id="pgrid" width="14" height="14" patternUnits="userSpaceOnUse" x="96" y="238"><path d="M14 0H0V14" fill="none" stroke="${v.gridColor}" stroke-width=".7"/></pattern>` +
        `<pattern id="pgrid5" width="70" height="70" patternUnits="userSpaceOnUse" x="96" y="238"><path d="M70 0H0V70" fill="none" stroke="${v.gridColor}" stroke-width="1.3"/></pattern>` +
        `<linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(v.curl, "#ffffff", 0.5)}"/><stop offset=".38" stop-color="${mix(v.curl, "#ffffff", 0.12)}"/><stop offset=".8" stop-color="${v.curl}"/><stop offset="1" stop-color="${mix(v.curl, "#000000", 0.25)}"/></linearGradient>` +
        `<linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(v.pen, "#ffffff", 0.55)}"/><stop offset=".42" stop-color="${v.pen}"/><stop offset="1" stop-color="${mix(v.pen, "#000000", 0.4)}"/></linearGradient>` +
        `<linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(v.binder, "#ffffff", 0.3)}"/><stop offset=".5" stop-color="${v.binder}"/><stop offset="1" stop-color="${mix(v.binder, "#000000", 0.45)}"/></linearGradient>` +
        `<linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${mix(v.ribbon, "#000000", 0.18)}"/><stop offset=".5" stop-color="${v.ribbon}"/><stop offset="1" stop-color="${mix(v.ribbon, "#ffffff", 0.25)}"/></linearGradient>` +
        `<linearGradient id="bdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(v.badgeBg, "#ffffff", 0.18)}"/><stop offset="1" stop-color="${mix(v.badgeBg, "#000000", 0.35)}"/></linearGradient>` +
        `<linearGradient id="hx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(v.hexBg, "#ffffff", 0.22)}"/><stop offset="1" stop-color="${mix(v.hexBg, "#000000", 0.4)}"/></linearGradient>` +
        `<linearGradient id="pshade" x1="0" y1="0" x2="1" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1a5a" stop-opacity=".16"/></linearGradient>` +
        `<linearGradient id="ptop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1460" stop-opacity=".28"/><stop offset="1" stop-color="#3a1460" stop-opacity="0"/></linearGradient>` +
        `<radialGradient id="orb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#efe6ff"/><stop offset=".45" stop-color="#a684f5"/><stop offset="1" stop-color="#3c1f86"/></radialGradient>` +
        `<clipPath id="paperc"><path d="${P}"/></clipPath>` +
        `<clipPath id="hexc"><path d="${rhex(566, 42, 30, 6)}"/></clipPath>` +
        `<filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>` +
        `<filter id="drop" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#3a0a4a" flood-opacity=".35"/></filter>` +
        `<filter id="crayon" x="-5%" y="-10%" width="110%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4" result="n"/>` +
        `<feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="dsp"/>` +
        `<feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.6 1.62" result="a"/><feComposite in="dsp" in2="a" operator="in"/></filter>`;

      let b = "";
      // background
      if (!o.transparent) {
        if (v.bgType === "photo" && v.bgPhoto) b += `<image data-f="bgPhoto" href="${v.bgPhoto}" x="0" y="0" width="736" height="575" preserveAspectRatio="xMidYMid slice"/>`;
        else b += `<rect data-f="bgA" width="736" height="575" fill="${v.bgType === "solid" ? v.bgA : "url(#bgr)"}"/>`;
      }
      // board: panel, edge, grid, clouds, bottom roll with perforations
      b += `<g data-f="board1" filter="url(#drop)"><path d="M168 -10H660Q668 -10 668 -2V520H168Z" fill="url(#brd)"/>` +
        `<path d="M660 -10H668Q674 -10 674 0V520H660Z" fill="${mix(v.board2, "#000000", 0.5)}"/></g>` +
        `<path d="M168 -10H660V520H168Z" fill="url(#bgrid)"/>` +
        `<g opacity=".55" filter="url(#soft)"><ellipse cx="300" cy="44" rx="120" ry="34" fill="#fff" opacity=".55"/><ellipse cx="470" cy="70" rx="90" ry="26" fill="#fff" opacity=".4"/><ellipse cx="620" cy="300" rx="40" ry="120" fill="#fff" opacity=".18"/></g>` +
        `<g data-f="board2"><rect x="60" y="506" width="608" height="90" rx="16" fill="url(#roll)"/>` +
        `<rect x="60" y="512" width="608" height="6" fill="#fff" opacity=".18"/>` +
        Array.from({ length: 80 }, (_, i) => `<circle cx="${78 + i * 7.3}" cy="548" r="1.5" fill="#fff" opacity=".75"/>`).join("") + `</g>`;
      // logo badge (hexagon) on the board
      if (v.showHex) {
        b += `<g data-f="logo" filter="url(#drop)"><path d="${rhex(566, 42, 34, 8)}" fill="url(#hx)"/><path d="${rhex(566, 42, 34, 8)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>` +
          (v.logo ? `<image href="${v.logo}" x="536" y="12" width="60" height="60" preserveAspectRatio="xMidYMid slice" clip-path="url(#hexc)"/>`
            : `<path d="M579 31A17 17 0 1 0 580 54" fill="none" stroke="#47d4ff" stroke-width="6" stroke-linecap="round"/><path d="M571 36A8 8 0 1 0 572 49" fill="none" stroke="#a8ecff" stroke-width="3" stroke-linecap="round"/>`) + `</g>`;
      }
      // curled sheet + binding strip
      if (v.showCurl) {
        b += `<g data-f="curl" filter="url(#drop)"><path d="M100 114Q99 99 114 98L606 101Q636 102 640 124V200Q640 214 626 214L118 216Q101 216 100 200Z" fill="url(#cu)"/>` +
          `<path d="M604 101Q640 102 643 142Q645 182 627 214H612Q632 172 604 101Z" fill="#fff" opacity=".35"/>` +
          `<rect x="112" y="106" width="480" height="16" rx="8" fill="#fff" opacity=".35" filter="url(#soft)"/></g>`;
      }
      b += `<rect x="124" y="211" width="508" height="29" rx="5" fill="#f4ecff" opacity=".95"/><rect x="124" y="236" width="508" height="4" fill="#5a2a8a" opacity=".18"/>`;
      // pen
      if (v.showPen) {
        b += `<g data-f="pen" filter="url(#drop)"><path d="M356 205L390 197V213Z" fill="url(#sv)"/><rect x="388" y="196" width="230" height="17" rx="8.5" fill="url(#pn)"/>` +
          `<rect x="496" y="195" width="16" height="19" rx="2.5" fill="url(#sv)"/><rect x="600" y="189" width="46" height="7" rx="3.5" fill="url(#sv)"/>` +
          `<rect x="612" y="197" width="34" height="15" rx="7" fill="${mix(v.pen, "#000000", 0.35)}"/><rect x="392" y="199" width="220" height="3" rx="1.5" fill="#fff" opacity=".55"/></g>`;
      }
      // the grid paper, with shading, ruler and marks
      b += `<g data-f="paper" filter="url(#drop)"><path d="${P}" fill="${v.paper}"/></g><g clip-path="url(#paperc)">` +
        (v.showGrid ? `<rect x="40" y="230" width="600" height="310" fill="url(#pgrid)" opacity=".9"/><rect x="40" y="230" width="600" height="310" fill="url(#pgrid5)" opacity=".7"/>` : "") +
        `<rect x="40" y="238" width="600" height="34" fill="url(#ptop)"/><path d="${P}" fill="url(#pshade)"/></g>`;
      if (v.showRuler) {
        let t = "";
        for (let y = 290, k = 0; y < 500; y += 6, k++) t += `<path d="M${626 - (k % 5 ? 5 : 10)} ${y}H626" stroke="#8c92ad" stroke-width=".8"/>`;
        for (let x = 140, k = 0; x < 600; x += 6, k++) t += `<path d="M${x} ${512 - (k % 5 ? 4 : 8)}V512" stroke="#8c92ad" stroke-width=".8" transform="skewX(0)"/>`;
        t += [468, 486, 504, 522].map((x) => `<circle cx="${x}" cy="258" r="5" fill="none" stroke="#8c92ad" stroke-width="1"/>`).join("");
        b += `<g opacity=".85">${t}</g>`;
      }
      // handwriting
      const tex = v.crayon ? ` filter="url(#crayon)"` : "";
      b += textEl(v, "title", 362, 376, 114, -4, tex) + textEl(v, "year", 296, 474, 84, -3, tex);
      // paperclip
      if (v.showPaperclip) b += `<g data-f="showPaperclip"><path d="M86 287H124A6.5 6.5 0 0 0 124 274H91A4.5 4.5 0 0 0 91 283H119" fill="none" stroke="url(#au)" stroke-width="2.8" stroke-linecap="round"/></g>`;
      // ribbon bookmark
      if (v.showRibbon) b += `<g data-f="ribbon" filter="url(#drop)"><path d="M82 500H110V568L96 555L82 568Z" fill="url(#rb)"/><path d="M82 500H110V508H82Z" fill="#000" opacity=".12"/></g>`;
      // binder clip, string and charm
      if (v.showBinder) {
        b += `<path d="M575 252Q600 236 622 244" fill="none" stroke="url(#au)" stroke-width="2.4"/><circle cx="622" cy="246" r="4" fill="none" stroke="url(#au)" stroke-width="2"/>` +
          `<g data-f="binder" filter="url(#drop)"><path d="M548 258L571 249L591 262L589 285L566 294L546 281Z" fill="url(#bd)"/><path d="M552 260L571 252L587 263" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/></g>` +
          `<path d="M622 250Q628 282 650 318" fill="none" stroke="#e8c25a" stroke-width="1.4"/>`;
        b += v.charm
          ? `<image data-f="charm" href="${v.charm}" x="596" y="300" width="128" height="128" preserveAspectRatio="xMidYMid meet" filter="url(#drop)"/>`
          : `<g data-f="charm" filter="url(#drop)"><rect x="643" y="314" width="14" height="10" rx="3" fill="url(#au)"/><circle cx="650" cy="356" r="33" fill="url(#orb)"/>` +
            `<ellipse cx="638" cy="341" rx="12" ry="8" fill="#fff" opacity=".7"/><path d="M650 342L655 352L666 354L658 361L660 372L650 367L640 372L642 361L634 354L645 352Z" fill="#fff" opacity=".9"/></g>`;
      }
      // badge with pushpin
      if (v.showBadge) {
        const fb = FONTS[v.badgeFont] || FONTS.clean;
        b += `<g data-f="badge" filter="url(#drop)"><rect x="26" y="428" width="68" height="68" rx="16" fill="url(#bdg)"/>` +
          `<rect x="27" y="429" width="66" height="66" rx="15" fill="none" stroke="#a99bff" stroke-opacity=".7" stroke-width="2"/>` +
          `<text x="60" y="474" text-anchor="middle" font-family="${esc(fb.stack)}" font-weight="${fb.weight}" font-size="${(30 * (v.badgeSize || 100) / 100).toFixed(1)}" fill="${v.badgeColor}">${esc(v.badge)}</text></g>` +
          `<circle cx="48" cy="432" r="8" fill="url(#au)"/><circle cx="46" cy="430" r="2.5" fill="#fff" opacity=".8"/>`;
      }
      return `<defs>${d}</defs><g transform="scale(${K.toFixed(5)})">${b}</g>`;
    },
  };
  const TEMPLATES = [SHOWREEL];
  const TPL = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));

  const TOOLS = {
    text: { label: "Text", icon: "text" },
    background: { label: "Background", icon: "bg" },
    colours: { label: "Colours", icon: "colours" },
    elements: { label: "Elements", icon: "elements" },
    media: { label: "Media", icon: "media" },
  };

  const defaults = (t) => Object.fromEntries(t.fields.map((f) => [f.id, f.value ?? ""]));
  const svgOf = (t, v, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.w || t.w}" height="${o.h || t.h}" viewBox="0 0 ${t.w} ${t.h}">${t.render(v, o)}</svg>`;
  const uriOf = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem("gl.mk." + k)); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem("gl.mk." + k, JSON.stringify(v)); return true; } catch { return false; } },
  };

  /* ---------- Gallery ---------- */
  const view = $("#tools");
  let built = false;
  function build() {
    built = true;
    view.innerHTML = `
      <div class="tl-scroll" id="tlGallery">
        <header class="sec-head">
          <div class="eyebrow bz rise" style="--d:0"><span class="bz-in"><span class="eyebrow-mark"></span><span>Tools</span><span class="eyebrow-sep"></span><span class="eyebrow-dim">Mockup studio</span></span></div>
          <h1 class="headline rise" style="--d:1">
            <span class="h-main">Mockups, <span class="h-chip" aria-hidden="true"><img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d63ff"/><stop offset=".5" stop-color="#8e5cff"/><stop offset="1" stop-color="#ff5fa2"/></linearGradient></defs><path d="M64 10C70 46 82 58 118 64C82 70 70 82 64 118C58 82 46 70 10 64C46 58 58 46 64 10Z" fill="url(#a)"/></svg>')}"></span> shipped.</span>
            <span class="h-sub">Tap anything. Export in 4K.</span>
          </h1>
        </header>
        <div class="tl-grid" id="tlGrid" role="list"></div>
      </div>
      <div class="ed" id="ed" hidden></div>`;
    renderGrid();
  }
  function renderGrid() {
    $("#tlGrid").innerHTML = TEMPLATES.map((t, k) => {
      const saved = store.get(t.id);
      const v = { ...defaults(t), ...(saved || {}) };
      return `
        <button class="tl-card rise" role="listitem" data-tpl="${t.id}" style="--d:${k}">
          <span class="tl-art"><img src="${uriOf(svgOf(t, v, { w: Math.round(t.w / 3), h: Math.round(t.h / 3) }))}" alt="" draggable="false"><span class="tl-sheen"></span></span>
          <span class="tl-meta"><span class="tl-name">${esc(t.name)}</span><span class="tl-size">${t.w} × ${t.h} · 4K export</span></span>
          <span class="tl-tag">${esc(t.tag)}</span>
          ${saved ? `<span class="tl-edited">Edited</span>` : ""}
          <span class="tl-open">Edit template</span>
        </button>`;
    }).join("");
  }
  view.addEventListener("click", (e) => {
    const card = e.target.closest(".tl-card");
    if (card) openEditor(card.dataset.tpl, card);
  });
  view.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".tl-card");
    if (!card || reduce.matches || e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -6}deg`);
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  });
  view.addEventListener("pointerout", (e) => {
    const card = e.target.closest?.(".tl-card");
    if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
  });

  /* ============================================================
     Editor (Edits-style): canvas, bottom tool dock, slide-up sheets
     ============================================================ */
  const E = { t: null, v: null, hist: [], hi: -1, tool: null, layer: null, sel: null, saveT: 0 };
  const fieldOf = (id) => E.t.fields.find((f) => f.id === id);

  function openEditor(id, fromCard) {
    const t = TPL[id];
    if (!t) return;
    E.t = t;
    E.v = { ...defaults(t), ...(store.get(t.id) || {}) };
    E.hist = [JSON.stringify(E.v)];
    E.hi = 0;
    E.tool = null;
    E.sel = null;
    E.layer = t.fields.find((f) => f.type === "text")?.id || null;
    const ed = $("#ed");
    ed.innerHTML = `
      <header class="ed-top">
        <button class="ed-round" data-act="close" aria-label="Close editor">${glyph("close")}</button>
        <div class="ed-name"><b>${esc(t.name)}</b><span id="edSaved">Saved</span></div>
        <div class="ed-right">
          <button class="ed-round" data-act="undo" aria-label="Undo" title="Undo (⌘Z)">${glyph("undo")}</button>
          <button class="ed-round" data-act="redo" aria-label="Redo" title="Redo (⇧⌘Z)">${glyph("redo")}</button>
          <button class="ed-export" data-act="export">Export</button>
        </div>
      </header>
      <div class="ed-stage" id="edStage">
        <div class="ed-canvas" id="edCanvas"></div>
        <div class="ed-hover" id="edHover"></div>
        <div class="ed-sel" id="edSel"><span></span></div>
      </div>
      <section class="ed-sheet" id="edSheet" aria-live="polite"></section>
      <nav class="ed-dock" id="edDock" aria-label="Tools">
        ${t.tools.map((k) => `<button class="ed-tool" data-tool="${k}" aria-pressed="false"><span class="ed-tool-ic">${glyph(TOOLS[k].icon)}</span><span>${TOOLS[k].label}</span></button>`).join("")}
      </nav>`;
    ed.hidden = false;
    document.body.classList.add("editing");
    paint();
    syncHistory();
    history.replaceState(null, "", "#tools/" + id);
    requestAnimationFrame(() => {
      ed.classList.add("open");
      fit();
      const from = fromCard && $(".tl-art img", fromCard), to = $("#edCanvas");
      if (from && to && !reduce.matches) {
        const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
        to.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: "0 0", borderRadius: "18px" },
          { transform: "none", transformOrigin: "0 0", borderRadius: "14px" }], { duration: 620, easing: EASE });
      }
      $$(".ed-tool", ed).forEach((b, k) => !reduce.matches && b.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 160 + k * 45, easing: SPRING, fill: "backwards" }));
    });
  }
  function closeEditor() {
    const ed = $("#ed");
    if (!ed || ed.hidden) return;
    ed.classList.remove("open");
    document.body.classList.remove("editing");
    setTimeout(() => { ed.hidden = true; ed.innerHTML = ""; }, reduce.matches ? 0 : 380);
    history.replaceState(null, "", "#tools");
    renderGrid();
  }

  function paint() {
    const c = $("#edCanvas");
    if (!c) return;
    c.innerHTML = svgOf(E.t, E.v);
    const svg = $("svg", c);
    svg.removeAttribute("width"); svg.removeAttribute("height");
    c.style.aspectRatio = `${E.t.w} / ${E.t.h}`;
    requestAnimationFrame(placeSel);
  }
  function fit() {
    const st = $("#edStage"), c = $("#edCanvas");
    if (!st || !c) return;
    const sheet = $("#edSheet"), sh = sheet.classList.contains("open") ? sheet.offsetHeight : 0;
    const pad = innerWidth < 700 ? 16 : 48;
    const w = st.clientWidth - pad * 2, h = st.clientHeight - sh - pad * 2;
    const s = Math.max(0.05, Math.min(w / E.t.w, h / E.t.h));
    c.style.width = Math.round(E.t.w * s) + "px";
    st.style.setProperty("--lift", `${-sh / 2}px`);
    setTimeout(placeSel, 460);
  }
  addEventListener("resize", () => { if (E.t && !$("#ed")?.hidden) fit(); });

  /* ---------- State, history, autosave ---------- */
  function set(id, value, { refreshSheet = false } = {}) {
    if (E.v[id] === value) return;
    E.v[id] = value;
    commit();
    paint();
    if (refreshSheet) renderSheet();
    autosave();
  }
  let commitT = 0;
  function commit() {
    // undo is available the moment anything changes; the snapshot itself is debounced
    const u = $('[data-act="undo"]'); if (u) u.disabled = false;
    clearTimeout(commitT);
    commitT = setTimeout(() => {
      const snap = JSON.stringify(E.v);
      if (snap === E.hist[E.hi]) return;
      E.hist = E.hist.slice(0, E.hi + 1);
      E.hist.push(snap);
      if (E.hist.length > 80) E.hist.shift();
      E.hi = E.hist.length - 1;
      syncHistory();
    }, 260);
  }
  function step(d) {
    clearTimeout(commitT);
    const snap = JSON.stringify(E.v);
    if (snap !== E.hist[E.hi]) { E.hist = E.hist.slice(0, E.hi + 1); E.hist.push(snap); E.hi = E.hist.length - 1; }
    const n = E.hi + d;
    if (n < 0 || n >= E.hist.length) { $(`[data-act="${d < 0 ? "undo" : "redo"}"]`)?.animate([{ transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "none" }], { duration: 240 }); return; }
    E.hi = n;
    E.v = JSON.parse(E.hist[n]);
    paint(); renderSheet(); autosave(); syncHistory();
  }
  function syncHistory() {
    const u = $('[data-act="undo"]'), r = $('[data-act="redo"]');
    if (u) u.disabled = E.hi <= 0 && JSON.stringify(E.v) === E.hist[0];
    if (r) r.disabled = E.hi >= E.hist.length - 1;
  }
  function autosave() {
    const s = $("#edSaved");
    if (s) { s.textContent = "Saving…"; s.classList.add("busy"); }
    clearTimeout(E.saveT);
    E.saveT = setTimeout(() => {
      const ok = store.set(E.t.id, E.v);
      if (s) { s.textContent = ok ? "Saved" : "Too large to autosave"; s.classList.remove("busy"); }
    }, 450);
  }

  /* ---------- Sheets ---------- */
  function openTool(tool) {
    const sheet = $("#edSheet");
    if (E.tool === tool) { closeTool(); return; }
    E.tool = tool;
    $$(".ed-tool").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tool === tool)));
    renderSheet();
    sheet.classList.add("open");
    if (!reduce.matches) $$(".ed-sheet-in > *", sheet).forEach((el, k) => el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 40 + k * 35, easing: SPRING, fill: "backwards" }));
    requestAnimationFrame(fit);
  }
  function closeTool() {
    E.tool = null;
    $$(".ed-tool").forEach((b) => b.setAttribute("aria-pressed", "false"));
    $("#edSheet")?.classList.remove("open");
    requestAnimationFrame(fit);
  }

  const swatches = (fid, extra = []) => {
    const cur = String(E.v[fid] || "").toLowerCase();
    const list = [...new Set([...extra, ...SWATCHES])];
    const custom = cur && !list.includes(cur);
    return `<div class="ed-swatches" data-colour="${fid}">
      <label class="ed-sw pick" title="Custom colour"><input type="color" value="${esc(cur || "#ffffff")}" data-colour-input="${fid}" aria-label="Custom colour"></label>
      ${custom ? `<button class="ed-sw" data-c="${cur}" aria-pressed="true" style="--c:${cur}"></button>` : ""}
      ${list.map((c) => `<button class="ed-sw" data-c="${c}" aria-pressed="${c === cur}" style="--c:${c}" aria-label="${c}"></button>`).join("")}
    </div>`;
  };
  const segOf = (fid, opts, cur) => `<div class="ed-seg" data-seg="${fid}" style="--n:${opts.length};--i:${Math.max(0, opts.findIndex(([o]) => o === cur))}"><span class="ed-seg-thumb"></span>${opts.map(([o, l]) => `<button data-v="${o}" aria-pressed="${o === cur}">${esc(l)}</button>`).join("")}</div>`;
  const imageTile = (f) => {
    const v = E.v[f.id];
    return `<div class="ed-media">
      <label class="ed-drop${v ? " has" : ""}" data-drop="${f.id}">
        ${v ? `<img src="${v}" alt="">` : `<span class="ed-drop-ic">${glyph("upload")}</span>`}
        <span class="ed-drop-t"><b>${esc(f.label)}</b><i>${v ? "Tap to replace" : esc(f.hint || "Tap or drop an image")}</i></span>
        <input type="file" accept="image/*" data-file="${f.id}" hidden>
      </label>
      ${v ? `<button class="ed-round sm" data-clear="${f.id}" aria-label="Remove ${esc(f.label)}">${glyph("trash")}</button>` : ""}
    </div>`;
  };

  function renderSheet() {
    const sheet = $("#edSheet");
    if (!sheet || !E.tool) return;
    const fs = E.t.fields.filter((f) => f.tool === E.tool);
    let html = "";
    if (E.tool === "export") html = exportHTML();
    else if (E.tool === "text") {
      const layers = fs.filter((f) => f.type === "text");
      if (!layers.some((l) => l.id === E.layer)) E.layer = layers[0]?.id;
      const id = E.layer;
      html = `
        <div class="ed-chips">${layers.map((l) => `<button class="ed-chip" data-layer="${l.id}" aria-pressed="${l.id === id}">${esc(l.label)}</button>`).join("")}</div>
        <input class="ed-input" type="text" value="${esc(E.v[id])}" data-input="${id}" spellcheck="false" aria-label="${esc(fieldOf(id).label)} text">
        <div class="ed-row-label">Font</div>
        <div class="ed-fonts">${FONT_OPTS.map(([fid, l]) => `<button class="ed-font" data-font="${fid}" aria-pressed="${E.v[id + "Font"] === fid}" style="font-family:${esc(FONTS[fid].stack)};font-weight:${FONTS[fid].weight}"><b>Aa</b><span>${l}</span></button>`).join("")}</div>
        <div class="ed-row-label">Colour</div>
        ${swatches(id + "Color")}
        <div class="ed-row-label">Size <output>${E.v[id + "Size"]}%</output></div>
        <input class="ed-range" type="range" min="50" max="160" step="1" value="${E.v[id + "Size"]}" data-range="${id}Size" style="--p:${((E.v[id + "Size"] - 50) / 110) * 100}%" aria-label="Text size">`;
    } else if (E.tool === "background") {
      const type = E.v.bgType;
      html = segOf("bgType", fieldOf("bgType").options, type);
      if (type === "gradient") {
        html += `<div class="ed-row-label">Presets</div><div class="ed-grads">${GRADIENTS.map(([a, b]) => `<button class="ed-grad" data-grad="${a},${b}" aria-pressed="${E.v.bgA === a && E.v.bgB === b}" style="--a:${a};--b:${b}"></button>`).join("")}</div>
          <div class="ed-row-label">Main</div>${swatches("bgA")}<div class="ed-row-label">Edge</div>${swatches("bgB")}`;
      } else if (type === "solid") html += `<div class="ed-row-label">Colour</div>${swatches("bgA")}`;
      else html += imageTile(fieldOf("bgPhoto"));
    } else if (E.tool === "colours") {
      html = fs.map((f) => `<div class="ed-row-label">${esc(f.label)}</div>${swatches(f.id)}`).join("");
    } else if (E.tool === "elements") {
      html = `<div class="ed-toggles">${fs.map((f) => `<button class="ed-toggle" data-toggle="${f.id}" aria-pressed="${!!E.v[f.id]}"><span class="ed-toggle-ic">${glyph(f.icon)}</span><span>${esc(f.label)}</span><i></i></button>`).join("")}</div>`;
    } else if (E.tool === "media") {
      html = fs.map(imageTile).join("");
    }
    const title = E.tool === "export" ? "Export" : TOOLS[E.tool].label;
    sheet.innerHTML = `<div class="ed-grab"></div><div class="ed-sheet-h"><b>${title}</b><button class="ed-done" data-act="done">Done</button></div><div class="ed-sheet-in">${html}</div>`;
    // keep the active swatch / chip in view
    $$(".ed-swatches, .ed-fonts, .ed-chips, .ed-grads", sheet).forEach((row) => { const on = $('[aria-pressed="true"]', row); if (on) row.scrollLeft = on.offsetLeft - row.clientWidth / 2 + on.offsetWidth / 2; });
  }

  /* ---------- Export ---------- */
  const EX = { fmt: "png", size: "4k", transparent: false };
  const exportSizes = () => {
    const long = Math.max(E.t.w, E.t.h);
    return [["1x", "HD", 1920 / long], ["2k", "2K", 2560 / long], ["4k", "4K", 3840 / long]].map(([id, l, s]) => [id, l, s, Math.round(E.t.w * s), Math.round(E.t.h * s)]);
  };
  function exportHTML() {
    const sizes = exportSizes(), cur = sizes.find(([id]) => id === EX.size);
    return `${segOf("__fmt", [["png", "PNG"], ["svg", "SVG"]], EX.fmt)}
      <div class="ed-sizes${EX.fmt === "svg" ? " off" : ""}">${sizes.map(([id, l, , w, h]) => `<button data-ex-size="${id}" aria-pressed="${EX.size === id}"><b>${l}</b><span>${w} × ${h}</span></button>`).join("")}</div>
      <button class="ed-switch" data-ex-transparent aria-pressed="${EX.transparent}"><span>Transparent background</span><i></i></button>
      <button class="ed-go" data-act="download"><span class="ed-go-t">${glyph("download")}<span>${EX.fmt === "svg" ? "Download SVG" : `Download ${cur[1]} PNG`}</span></span><span class="ed-go-bar"></span></button>
      <p class="ed-note">${EX.fmt === "svg" ? "Vector, sharp at any size. Text uses the fonts on the viewer's device." : `${cur[3]} × ${cur[4]} px`}</p>`;
  }
  async function download(go) {
    if (go.classList.contains("busy")) return;
    go.classList.add("busy");
    try {
      const svg = svgOf(E.t, E.v, { transparent: EX.transparent });
      let blob;
      if (EX.fmt === "svg") blob = new Blob([svg], { type: "image/svg+xml" });
      else {
        const s = exportSizes().find(([id]) => id === EX.size)[2];
        const img = new Image();
        img.src = uriOf(svg);
        await img.decode();
        const c = document.createElement("canvas");
        c.width = Math.round(E.t.w * s); c.height = Math.round(E.t.h * s);
        const x = c.getContext("2d");
        x.imageSmoothingQuality = "high";
        x.drawImage(img, 0, 0, c.width, c.height);
        blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), "image/png"));
      }
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${E.t.id}-${EX.fmt === "svg" ? "vector" : EX.size}.${EX.fmt}` });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      go.classList.add("done");
      $(".ed-go-t > span", go).textContent = "Downloaded";
      setTimeout(() => { if (E.tool === "export") renderSheet(); }, 1500);
    } catch (err) {
      console.error(err);
      go.classList.remove("busy");
      $(".ed-go-t > span", go).textContent = "Export failed, try again";
    }
  }

  /* ---------- Canvas selection + inline editing ---------- */
  function boxOf(id) {
    const els = $$(`#edCanvas [data-f="${id}"]`);
    if (!els.length) return null;
    const st = $("#edStage").getBoundingClientRect();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const el of els) { const q = el.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return { left: l - st.left, top: t - st.top, width: r - l, height: b - t };
  }
  function place(el, box, label) {
    if (!el) return;
    if (!box) { el.classList.remove("on"); return; }
    Object.assign(el.style, { left: box.left - 5 + "px", top: box.top - 5 + "px", width: box.width + 10 + "px", height: box.height + 10 + "px" });
    el.classList.add("on");
    if (label != null && el.firstElementChild) el.firstElementChild.textContent = label;
  }
  const labelOf = (id) => fieldOf(id)?.label || id;
  function placeSel() { if (E.t) place($("#edSel"), E.sel ? boxOf(E.sel) : null, E.sel ? labelOf(E.sel) : ""); }
  function selectEl(id) {
    const f = fieldOf(id);
    if (!f) return;
    E.sel = id;
    placeSel();
    if (f.type === "text") E.layer = id;
    if (f.tool && f.tool !== E.tool) openTool(f.tool);
    else renderSheet();
  }
  function inlineEdit(id) {
    const f = fieldOf(id);
    if (!f || f.type !== "text") return;
    const box = boxOf(id);
    if (!box) return;
    const inp = document.createElement("input");
    inp.className = "ed-inline";
    inp.value = E.v[id];
    Object.assign(inp.style, { left: box.left - 8 + "px", top: box.top + box.height / 2 - 26 + "px", width: Math.max(200, box.width + 16) + "px" });
    $("#edStage").appendChild(inp);
    inp.focus(); inp.select();
    const done = () => { if (!inp.isConnected) return; set(id, inp.value, { refreshSheet: true }); inp.remove(); };
    inp.addEventListener("input", () => { E.v[id] = inp.value; paint(); });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(); } });
    inp.addEventListener("blur", done);
  }

  /* ---------- Editor events ---------- */
  view.addEventListener("click", (e) => {
    if (!E.t || $("#ed")?.hidden) return;
    const t = e.target;
    const act = t.closest("[data-act]")?.dataset.act;
    if (act === "close") return closeEditor();
    if (act === "undo") return step(-1);
    if (act === "redo") return step(1);
    if (act === "export") return openTool("export");
    if (act === "done") return closeTool();
    if (act === "download") return download(t.closest("[data-act]"));
    const tool = t.closest("[data-tool]");
    if (tool) return openTool(tool.dataset.tool);
    const layer = t.closest("[data-layer]");
    if (layer) { E.layer = layer.dataset.layer; E.sel = E.layer; placeSel(); renderSheet(); return; }
    const font = t.closest("[data-font]");
    if (font) { set(E.layer + "Font", font.dataset.font, { refreshSheet: true }); return; }
    const sw = t.closest(".ed-sw[data-c]");
    if (sw) {
      set(sw.closest("[data-colour]").dataset.colour, sw.dataset.c);
      $$(".ed-sw", sw.parentElement).forEach((b) => b.setAttribute("aria-pressed", String(b === sw)));
      if (!reduce.matches) sw.animate([{ transform: "scale(.8)" }, { transform: "scale(1.12)" }, { transform: "none" }], { duration: 360, easing: SPRING });
      return;
    }
    const grad = t.closest("[data-grad]");
    if (grad) { const [a, b] = grad.dataset.grad.split(","); E.v.bgA = a; set("bgB", b, { refreshSheet: true }); return; }
    const seg = t.closest("[data-seg] button");
    if (seg) {
      const key = seg.closest("[data-seg]").dataset.seg;
      if (key === "__fmt") { EX.fmt = seg.dataset.v; renderSheet(); return; }
      set(key, seg.dataset.v, { refreshSheet: true });
      return;
    }
    const tog = t.closest("[data-toggle]");
    if (tog) {
      const id = tog.dataset.toggle;
      set(id, !E.v[id]);
      tog.setAttribute("aria-pressed", String(!!E.v[id]));
      if (!reduce.matches) $(".ed-toggle-ic", tog).animate([{ transform: "scale(.8) rotate(-8deg)" }, { transform: "none" }], { duration: 380, easing: SPRING });
      return;
    }
    const exs = t.closest("[data-ex-size]");
    if (exs) { EX.size = exs.dataset.exSize; EX.fmt = "png"; renderSheet(); return; }
    if (t.closest("[data-ex-transparent]")) { EX.transparent = !EX.transparent; renderSheet(); return; }
    const clr = t.closest("[data-clear]");
    if (clr) { set(clr.dataset.clear, "", { refreshSheet: true }); return; }
    // canvas: tap an element to edit it
    const hit = t.closest("#edCanvas [data-f]");
    if (hit) { selectEl(hit.dataset.f); return; }
    if (t.closest("#edStage") && !t.closest(".ed-inline")) { E.sel = null; placeSel(); if (E.tool) closeTool(); }
  });
  view.addEventListener("dblclick", (e) => { const hit = e.target.closest("#edCanvas [data-f]"); if (hit) inlineEdit(hit.dataset.f); });
  view.addEventListener("pointermove", (e) => {
    const hov = $("#edHover");
    if (!hov || e.pointerType !== "mouse") return;
    const hit = e.target.closest?.("#edCanvas [data-f]");
    place(hov, hit && hit.dataset.f !== E.sel ? boxOf(hit.dataset.f) : null);
  });
  view.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches("[data-input]")) { E.v[t.dataset.input] = t.value; paint(); commit(); autosave(); return; }
    if (t.matches("[data-colour-input]")) {
      const id = t.dataset.colourInput;
      E.v[id] = t.value; paint(); commit(); autosave();
      return;
    }
    if (t.matches("[data-range]")) {
      const id = t.dataset.range;
      E.v[id] = +t.value; paint(); commit(); autosave();
      t.style.setProperty("--p", ((t.value - t.min) / (t.max - t.min)) * 100 + "%");
      const out = t.previousElementSibling?.querySelector("output"); if (out) out.textContent = t.value + "%";
    }
  });
  view.addEventListener("change", (e) => {
    if (e.target.matches("[data-colour-input]")) renderSheet();
    if (e.target.matches("[data-file]")) readImage(e.target.dataset.file, e.target.files[0]);
  });
  function readImage(id, file) {
    if (!file || !file.type.startsWith("image/")) return;
    const r = new FileReader();
    r.onload = () => { if (id === "bgPhoto") E.v.bgType = "photo"; set(id, r.result, { refreshSheet: true }); };
    r.readAsDataURL(file);
  }
  view.addEventListener("dragover", (e) => { if (e.target.closest?.("[data-drop], #edStage")) { e.preventDefault(); e.target.closest("[data-drop]")?.classList.add("over"); } });
  view.addEventListener("dragleave", (e) => e.target.closest?.("[data-drop]")?.classList.remove("over"));
  view.addEventListener("drop", (e) => {
    const d = e.target.closest?.("[data-drop]");
    const onStage = e.target.closest?.("#edStage");
    if (!d && !onStage) return;
    e.preventDefault();
    d?.classList.remove("over");
    const hit = e.target.closest?.("#edCanvas [data-f]");
    const isImg = (id) => fieldOf(id)?.type === "image";
    // dropping on the canvas: onto an image slot fills it, anywhere else becomes the background photo
    const target = d?.dataset.drop || (hit && isImg(hit.dataset.f) ? hit.dataset.f : hit?.dataset.f === "logo" ? "logo" : "bgPhoto");
    readImage(target, e.dataTransfer.files[0]);
  });

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    if (window.GLSections?.current() !== "tools") return;
    const mod = e.metaKey || e.ctrlKey, typing = !!e.target.matches?.("input, textarea");
    const editing = E.t && !$("#ed")?.hidden;
    if (e.key === "Escape") {
      e.stopImmediatePropagation();
      if (e.target.closest?.(".ed-inline")) return;
      if (editing && E.tool) closeTool();
      else if (editing) closeEditor();
      else GLSections.show("icons");
      return;
    }
    if ((mod && e.key.toLowerCase() === "k") || (!typing && e.key === "/")) { e.stopImmediatePropagation(); return; }
    if (!editing) return;
    if (mod && e.key.toLowerCase() === "z" && !typing) { e.preventDefault(); e.stopImmediatePropagation(); step(e.shiftKey ? 1 : -1); return; }
    if (mod && e.key.toLowerCase() === "e") { e.preventDefault(); e.stopImmediatePropagation(); openTool("export"); }
  }, true);

  window.GLSections.register("tools", {
    el: view,
    onShow: () => { if (!built) build(); },
    onHide: () => { if (E.t && !$("#ed")?.hidden) closeEditor(); },
    onHash: (rest) => { if (TPL[rest[0]]) openEditor(rest[0]); },
  });
  window.GlossLineTools = { TEMPLATES };
})();

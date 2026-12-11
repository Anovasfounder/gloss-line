/* GlossLine Tools · Mockup studio. No dependencies.
   A template is { id, name, cat, w, h, fields: [...], render(v, opt) -> SVG body }.
   Every element a field controls carries data-f="<field id>", so clicking it on the
   canvas selects that field. The editor, history, autosave and export are generic:
   add a template by appending to TEMPLATES (the real mockups replace the samples). */
(() => {
  const GL = window.GlossLine, D = window.GLOSSLINE_DATA;
  const BY = Object.fromEntries(D.icons.map((i) => [i.name, i]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.32,.72,0,1)";
  const SPRING = "cubic-bezier(.34,1.4,.64,1)";

  /* ---------- UI glyphs (GlossLine line grammar on the 128 grid) ---------- */
  const G = {
    back: ["M78 28L42 64L78 100"],
    undo: ["M40 52H82A26 26 0 0 1 82 104H52", "M58 30L36 52L58 74"],
    redo: ["M88 52H46A26 26 0 0 0 46 104H76", "M70 30L92 52L70 74"],
    download: ["M64 18V80", "M38 56L64 82L90 56", "M24 108H104"],
    image: ["M40 22H88A20 20 0 0 1 108 42V86A20 20 0 0 1 88 106H40A20 20 0 0 1 20 86V42A20 20 0 0 1 40 22Z", "M22 94L48 70C52 66 56 66 60 70L76 86", "M70 80L80 72C84 68 88 68 92 72L106 86"],
    close: ["M36 36L92 92", "M92 36L36 92"],
    check: ["M28 66L52 90L100 38"],
    reset: ["M24 64A40 40 0 1 0 40 32", "M40 12V32H20"],
    fit: ["M20 44V28A8 8 0 0 1 28 20H44", "M84 20H100A8 8 0 0 1 108 28V44", "M108 84V100A8 8 0 0 1 100 108H84", "M44 108H28A8 8 0 0 1 20 100V84"],
    wand: ["M24 104L80 48", "M96 14V34", "M86 24H106", "M104 54V66", "M98 60H110", "M60 16V26", "M55 21H65"],
    grid: ["M24 24H56V56H24Z", "M72 24H104V56H72Z", "M24 72H56V104H24Z", "M72 72H104V104H72Z"],
    sparkle: ["M64 16C68 44 84 60 112 64C84 68 68 84 64 112C60 84 44 68 16 64C44 60 60 44 64 16Z"],
  };
  const glyph = (n) => `<svg class="g" viewBox="0 0 128 128" aria-hidden="true">${G[n].map((d) => `<path d="${d}"/>`).join("")}</svg>`;

  /* ---------- SVG building blocks for templates ---------- */
  const FONT = `-apple-system, 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif`;
  // Wrap text into tspans by an estimated glyph width (exports can't measure fonts)
  function text(f, str, x, y, o = {}) {
    const size = o.size || 32, weight = o.weight || 600, lh = (o.lh || 1.12) * size;
    const per = size * (weight >= 700 ? 0.56 : 0.52);
    const lines = [];
    for (const para of String(str ?? "").split("\n")) {
      let line = "";
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const next = line ? line + " " + word : word;
        if (o.maxW && next.length * per > o.maxW && line) { lines.push(line); line = word; } else line = next;
      }
      lines.push(line);
    }
    const shown = o.maxLines ? lines.slice(0, o.maxLines) : lines;
    const dy0 = o.valign === "bottom" ? -(shown.length - 1) * lh : 0;
    return `<text data-f="${f}" x="${x}" y="${y + dy0}" font-family="${FONT}" font-size="${size}" font-weight="${weight}"` +
      ` fill="${o.fill || "#fff"}"${o.op != null ? ` fill-opacity="${o.op}"` : ""} text-anchor="${o.anchor || "start"}"` +
      ` letter-spacing="${o.ls ?? (size > 60 ? -size * 0.03 : 0)}">` +
      shown.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l) || " "}</tspan>`).join("") + `</text>`;
  }
  const rr = (x, y, w, h, r, attrs = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${attrs}/>`;
  const lin = (id, a, b, x2 = 1, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  // An image slot: the uploaded picture, or generated placeholder UI art
  function slot(f, src, x, y, w, h, r, accent = "#3d63ff", dark = false) {
    const id = "mkc-" + f;
    const clip = `<clipPath id="${id}">${rr(x, y, w, h, r)}</clipPath>`;
    if (src) return `<defs>${clip}</defs><g data-f="${f}" clip-path="url(#${id})"><image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g>`;
    const bg = dark ? "#111216" : "#f4f5f8", card = dark ? "#1c1d22" : "#ffffff", ink = dark ? "#2a2b31" : "#e6e8ee";
    const u = Math.min(w, h) / 20, pad = u * 1.6;
    let art = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>`;
    art += rr(x + pad, y + pad, w - pad * 2, u * 2.2, u * 1.1, `fill="${card}"`);
    art += rr(x + pad, y + pad * 2 + u * 2.2, w - pad * 2, h * 0.32, u * 1.4, `fill="url(#${id}-g)"`);
    const cy = y + pad * 3 + u * 2.2 + h * 0.32, cols = w > h ? 3 : 2, cw = (w - pad * (cols + 1)) / cols;
    for (let k = 0; k < cols; k++) art += rr(x + pad + k * (cw + pad), cy, cw, Math.max(u * 3, y + h - cy - pad), u, `fill="${card}"`);
    for (let k = 0; k < cols; k++) art += rr(x + pad * 1.8 + k * (cw + pad), cy + u * 1.2, cw * 0.55, u * 0.8, u * 0.4, `fill="${ink}"`);
    return `<defs>${clip}${lin(id + "-g", accent, shade(accent, -0.35))}</defs><g data-f="${f}" clip-path="url(#${id})">${art}</g>`;
  }
  // A GlossLine icon nested at (x, y) in any preset
  function icon(f, name, style, x, y, size, theme = "light", accent = false) {
    const ic = BY[name] || BY.home;
    const svg = GL.render(ic, { style, theme, accent });
    return `<g data-f="${f}">` + svg.replace(/^<svg[^>]*>/, `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 128 128">`) + `</g>`;
  }
  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const shade = (h, t) => "#" + hex(h).map((v) => Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t).toString(16).padStart(2, "0")).join("");
  const isDark = (h) => { const [r, g, b] = hex(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140; };
  // Phone frame with a screen slot
  function phone(f, src, x, y, w, accent, dark) {
    const h = w * 2.05, r = w * 0.15, b = w * 0.045;
    return `<g filter="url(#mk-shadow)">${rr(x, y, w, h, r, `fill="#0b0b0d" stroke="#2c2c32" stroke-width="${w * 0.012}"`)}</g>` +
      slot(f, src, x + b, y + b, w - b * 2, h - b * 2, r - b, accent, dark) +
      rr(x + w * 0.36, y + b * 1.7, w * 0.28, w * 0.075, w * 0.0375, `fill="#0b0b0d"`) +
      rr(x, y, w, h, r, `fill="url(#mk-glare)"`);
  }
  const SHADOW = `<filter id="mk-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="30" stdDeviation="40" flood-color="#000" flood-opacity=".35"/></filter>` +
    `<linearGradient id="mk-glare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>`;

  const PRESET_OPTS = GL.styles.filter((s) => !s.brandOnly).map((s) => [s.id, s.label]);

  /* ---------- Sample templates (dummy until the real mockups arrive) ---------- */
  const TEMPLATES = [
    {
      id: "phone-launch", name: "App launch", cat: "devices", w: 1600, h: 1200, tag: "Phone",
      fields: [
        { id: "badge", type: "text", label: "Badge", value: "New on iOS" },
        { id: "headline", type: "textarea", label: "Headline", value: "Your app, beautifully shipped." },
        { id: "sub", type: "textarea", label: "Subline", value: "Drop in a screenshot, rewrite every word, export in 4K." },
        { id: "screen", type: "image", label: "Screenshot" },
        { id: "bg1", type: "color", label: "Background", value: "#0b1026", group: "Colours" },
        { id: "bg2", type: "color", label: "Glow", value: "#3d63ff", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#ffffff", group: "Colours" },
      ],
      render: (v, o) => `<defs>${SHADOW}${lin("bg", v.bg1, v.bg2)}<radialGradient id="halo" cx=".7" cy=".5" r=".6"><stop offset="0" stop-color="${v.bg2}" stop-opacity=".55"/><stop offset="1" stop-color="${v.bg2}" stop-opacity="0"/></radialGradient></defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1600" height="1200" fill="url(#bg)"/><rect data-f="bg2" width="1600" height="1200" fill="url(#halo)"/>`) +
        `<g data-f="badge">${rr(120, 330, Math.max(180, String(v.badge).length * 17 + 56), 52, 26, `fill="${v.ink}" fill-opacity=".12" stroke="${v.ink}" stroke-opacity=".22"`)}</g>` +
        text("badge", v.badge, 148, 365, { size: 26, weight: 600, fill: v.ink }) +
        text("headline", v.headline, 120, 500, { size: 92, weight: 800, fill: v.ink, maxW: 700, lh: 1.04, maxLines: 4 }) +
        text("sub", v.sub, 120, 800, { size: 32, weight: 500, fill: v.ink, op: 0.72, maxW: 640, lh: 1.35, maxLines: 3 }) +
        phone("screen", v.screen, 940, 110, 480, v.bg2, false),
    },
    {
      id: "laptop-web", name: "Website on laptop", cat: "devices", w: 1600, h: 1000, tag: "Laptop",
      fields: [
        { id: "title", type: "text", label: "Title", value: "Launch week, done right." },
        { id: "caption", type: "text", label: "Caption", value: "A landing page that sells itself." },
        { id: "screen", type: "image", label: "Screenshot" },
        { id: "bg1", type: "color", label: "Background top", value: "#f4f1ec", group: "Colours" },
        { id: "bg2", type: "color", label: "Background bottom", value: "#e2dbd0", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#141417", group: "Colours" },
        { id: "accent", type: "color", label: "Accent", value: "#ff6a3d", group: "Colours" },
      ],
      render: (v, o) => `<defs>${SHADOW}${lin("bg", v.bg1, v.bg2, 0, 1)}${lin("base", "#e7e8ec", "#9fa3ad", 0, 1)}</defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1600" height="1000" fill="url(#bg)"/>`) +
        text("title", v.title, 800, 118, { size: 60, weight: 800, fill: v.ink, anchor: "middle" }) +
        text("caption", v.caption, 800, 172, { size: 28, weight: 500, fill: v.ink, op: 0.6, anchor: "middle" }) +
        `<g filter="url(#mk-shadow)">${rr(330, 230, 940, 600, 30, `fill="#111114" stroke="#33343a" stroke-width="3"`)}</g>` +
        slot("screen", v.screen, 352, 252, 896, 556, 12, v.accent) +
        `<path d="M230 836H1370L1340 878Q1334 886 1322 886H278Q266 886 260 878Z" fill="url(#base)"/>` +
        rr(720, 836, 160, 12, 6, `fill="#8c909a"`),
    },
    {
      id: "browser", name: "Browser window", cat: "devices", w: 1600, h: 1000, tag: "Web",
      fields: [
        { id: "url", type: "text", label: "Address", value: "glossline.app" },
        { id: "screen", type: "image", label: "Page screenshot" },
        { id: "frame", type: "select", label: "Window", value: "light", options: [["light", "Light"], ["dark", "Dark"]] },
        { id: "bg1", type: "color", label: "Background", value: "#7c5cff", group: "Colours" },
        { id: "bg2", type: "color", label: "Background 2", value: "#ff7ab6", group: "Colours" },
      ],
      render: (v, o) => {
        const dk = v.frame === "dark", chrome = dk ? "#1e1f24" : "#f3f4f7", pill = dk ? "#2c2d33" : "#ffffff", ink = dk ? "#c9cad1" : "#5b5d66";
        return `<defs>${SHADOW}${lin("bg", v.bg1, v.bg2)}</defs>` +
          (o.transparent ? "" : `<rect data-f="bg1" width="1600" height="1000" fill="url(#bg)"/>`) +
          `<g data-f="frame" filter="url(#mk-shadow)">${rr(150, 110, 1300, 800, 26, `fill="${chrome}"`)}</g>` +
          ["#ff5f57", "#febc2e", "#28c840"].map((c, k) => `<circle cx="${196 + k * 34}" cy="150" r="10" fill="${c}"/>`).join("") +
          `<g data-f="url">${rr(560, 130, 480, 40, 20, `fill="${pill}"`)}</g>` +
          text("url", v.url, 800, 158, { size: 20, weight: 500, fill: ink, anchor: "middle" }) +
          slot("screen", v.screen, 150, 190, 1300, 720, 0, v.bg1, dk) +
          `<path d="M150 190H1450V884Q1450 910 1424 910H176Q150 910 150 884Z" fill="none"/>`;
      },
    },
    {
      id: "appstore", name: "App Store shot", cat: "devices", w: 1290, h: 2796, tag: "Store",
      fields: [
        { id: "headline", type: "textarea", label: "Headline", value: "Plan your week in seconds" },
        { id: "sub", type: "text", label: "Subline", value: "Smart lists that sort themselves" },
        { id: "screen", type: "image", label: "Screenshot" },
        { id: "bg1", type: "color", label: "Background", value: "#ffd84d", group: "Colours" },
        { id: "bg2", type: "color", label: "Background 2", value: "#ff9f1a", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#1b1306", group: "Colours" },
      ],
      render: (v, o) => `<defs>${SHADOW}${lin("bg", v.bg1, v.bg2, 0, 1)}</defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1290" height="2796" fill="url(#bg)"/>`) +
        text("headline", v.headline, 645, 300, { size: 120, weight: 800, fill: v.ink, anchor: "middle", maxW: 1080, lh: 1.02, maxLines: 3 }) +
        text("sub", v.sub, 645, 620, { size: 46, weight: 500, fill: v.ink, op: 0.7, anchor: "middle", maxW: 1080 }) +
        phone("screen", v.screen, 245, 760, 800, v.bg2, false),
    },
    {
      id: "post-square", name: "Square post", cat: "social", w: 1080, h: 1080, tag: "Social",
      fields: [
        { id: "icon", type: "icon", label: "Icon", value: "sparkles" },
        { id: "iconStyle", type: "select", label: "Icon preset", value: "3d", options: PRESET_OPTS },
        { id: "headline", type: "textarea", label: "Headline", value: "Ship the update people actually notice." },
        { id: "body", type: "textarea", label: "Body", value: "Six presets. One hand-drawn set. Zero design debt." },
        { id: "handle", type: "text", label: "Handle", value: "@glossline" },
        { id: "bg1", type: "color", label: "Background", value: "#111114", group: "Colours" },
        { id: "bg2", type: "color", label: "Gradient", value: "#3a2a7a", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#ffffff", group: "Colours" },
      ],
      render: (v, o) => `<defs>${lin("bg", v.bg1, v.bg2)}</defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1080" height="1080" fill="url(#bg)"/>`) +
        icon("icon", v.icon, v.iconStyle, 90, 90, 230, isDark(v.bg1) ? "dark" : "light") +
        text("headline", v.headline, 96, 520, { size: 88, weight: 800, fill: v.ink, maxW: 880, lh: 1.04, maxLines: 4 }) +
        text("body", v.body, 96, 880, { size: 34, weight: 500, fill: v.ink, op: 0.7, maxW: 860, lh: 1.3, maxLines: 2 }) +
        text("handle", v.handle, 984, 1000, { size: 28, weight: 600, fill: v.ink, op: 0.55, anchor: "end" }),
    },
    {
      id: "story", name: "Story", cat: "social", w: 1080, h: 1920, tag: "9:16",
      fields: [
        { id: "photo", type: "image", label: "Photo" },
        { id: "kicker", type: "text", label: "Kicker", value: "OUT NOW" },
        { id: "headline", type: "textarea", label: "Headline", value: "The glossiest icons on the internet" },
        { id: "cta", type: "text", label: "Button", value: "Swipe up" },
        { id: "bg1", type: "color", label: "Background", value: "#0d0d10", group: "Colours" },
        { id: "accent", type: "color", label: "Accent", value: "#30d158", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#ffffff", group: "Colours" },
      ],
      render: (v, o) => `<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="${v.bg1}" stop-opacity="0"/><stop offset="1" stop-color="${v.bg1}"/></linearGradient></defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1080" height="1920" fill="${v.bg1}"/>`) +
        slot("photo", v.photo, 0, 0, 1080, 1240, 0, v.accent, true) +
        `<rect y="0" width="1080" height="1250" fill="url(#fade)" pointer-events="none"/>` +
        text("kicker", v.kicker, 90, 1290, { size: 34, weight: 700, fill: v.accent, ls: 6 }) +
        text("headline", v.headline, 90, 1400, { size: 104, weight: 800, fill: v.ink, maxW: 900, lh: 1.02, maxLines: 3 }) +
        `<g data-f="cta">${rr(90, 1700, 380, 100, 50, `fill="${v.accent}"`)}</g>` +
        text("cta", v.cta, 280, 1764, { size: 36, weight: 700, fill: isDark(v.accent) ? "#fff" : "#0b0b0d", anchor: "middle" }),
    },
    {
      id: "business-card", name: "Business card", cat: "print", w: 1050, h: 600, tag: "Print",
      fields: [
        { id: "icon", type: "icon", label: "Logo", value: "diamond" },
        { id: "iconStyle", type: "select", label: "Logo preset", value: "metal", options: PRESET_OPTS },
        { id: "name", type: "text", label: "Name", value: "Anubhav Singh" },
        { id: "role", type: "text", label: "Role", value: "Founder, GlossLine" },
        { id: "email", type: "text", label: "Email", value: "hello@glossline.app" },
        { id: "phone", type: "text", label: "Phone", value: "+91 00000 00000" },
        { id: "bg1", type: "color", label: "Card", value: "#f6f5f2", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#141417", group: "Colours" },
        { id: "accent", type: "color", label: "Accent", value: "#0a32f5", group: "Colours" },
      ],
      render: (v, o) => (o.transparent ? "" : `<rect data-f="bg1" width="1050" height="600" fill="${v.bg1}"/>`) +
        `<rect data-f="accent" x="0" y="0" width="16" height="600" fill="${v.accent}"/>` +
        icon("icon", v.icon, v.iconStyle, 80, 74, 132, isDark(v.bg1) ? "dark" : "light") +
        text("name", v.name, 84, 330, { size: 56, weight: 800, fill: v.ink }) +
        text("role", v.role, 84, 378, { size: 28, weight: 500, fill: v.ink, op: 0.6 }) +
        `<rect x="84" y="420" width="882" height="2" fill="${v.ink}" fill-opacity=".1"/>` +
        text("email", v.email, 84, 492, { size: 26, weight: 600, fill: v.accent }) +
        text("phone", v.phone, 966, 492, { size: 26, weight: 500, fill: v.ink, op: 0.7, anchor: "end" }),
    },
    {
      id: "poster", name: "Event poster", cat: "print", w: 1200, h: 1700, tag: "Poster",
      fields: [
        { id: "icon", type: "icon", label: "Hero icon", value: "trophy" },
        { id: "iconStyle", type: "select", label: "Icon preset", value: "glow", options: PRESET_OPTS },
        { id: "title", type: "textarea", label: "Title", value: "Design Night 2027" },
        { id: "date", type: "text", label: "Date", value: "Fri · 14 May · 7 pm" },
        { id: "venue", type: "text", label: "Venue", value: "The Glass House, Bengaluru" },
        { id: "bg1", type: "color", label: "Background", value: "#07060f", group: "Colours" },
        { id: "bg2", type: "color", label: "Glow", value: "#6366f1", group: "Colours" },
        { id: "ink", type: "color", label: "Text", value: "#ffffff", group: "Colours" },
      ],
      render: (v, o) => `<defs><radialGradient id="glow" cx=".5" cy=".36" r=".55"><stop offset="0" stop-color="${v.bg2}" stop-opacity=".6"/><stop offset="1" stop-color="${v.bg2}" stop-opacity="0"/></radialGradient></defs>` +
        (o.transparent ? "" : `<rect data-f="bg1" width="1200" height="1700" fill="${v.bg1}"/><rect data-f="bg2" width="1200" height="1700" fill="url(#glow)"/>`) +
        `<rect x="40" y="40" width="1120" height="1620" rx="36" fill="none" stroke="${v.ink}" stroke-opacity=".18" stroke-width="3"/>` +
        icon("icon", v.icon, v.iconStyle, 360, 180, 480, isDark(v.bg1) ? "dark" : "light") +
        text("title", v.title, 600, 900, { size: 140, weight: 800, fill: v.ink, anchor: "middle", maxW: 1000, lh: 1, maxLines: 3 }) +
        text("date", v.date, 600, 1400, { size: 44, weight: 700, fill: v.ink, anchor: "middle" }) +
        text("venue", v.venue, 600, 1470, { size: 34, weight: 500, fill: v.ink, op: 0.65, anchor: "middle" }),
    },
  ];
  const CATS = [["all", "All"], ["devices", "Devices"], ["social", "Social"], ["print", "Print"]];
  const TPL = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));

  const defaults = (t) => Object.fromEntries(t.fields.map((f) => [f.id, f.value ?? ""]));
  const svgOf = (t, v, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.w || t.w}" height="${o.h || t.h}" viewBox="0 0 ${t.w} ${t.h}">${t.render(v, o)}</svg>`;
  const uriOf = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

  /* ---------- Storage ---------- */
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem("gl.mk." + k)); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem("gl.mk." + k, JSON.stringify(v)); return true; } catch { return false; } },
  };

  /* ---------- DOM ---------- */
  const view = $("#tools"), stage = $("#stage");
  const nav = $("#topnav");
  let open = false;

  function renderShell() {
    view.innerHTML = `
      <div class="tl-scroll" id="tlGallery">
        <header class="tl-head">
          <div class="tl-eyebrow bz"><span class="bz-in"><span class="tl-spark">${glyph("sparkle")}</span>Tools<span class="tl-sep"></span><span class="tl-dim">Mockup studio</span></span></div>
          <h1 class="tl-title">Make it look <span class="tl-shine">shipped.</span></h1>
          <p class="tl-sub">Pick a template, change every word, colour, image and icon, then export in 4K.</p>
          <div class="tl-tools" role="tablist" aria-label="Tools">
            <button class="tl-tool on" role="tab" aria-selected="true">${glyph("grid")}<span>Mockups</span></button>
            <button class="tl-tool" role="tab" aria-selected="false" disabled>${glyph("wand")}<span>Banners</span><i>Soon</i></button>
            <button class="tl-tool" role="tab" aria-selected="false" disabled>${glyph("image")}<span>App tiles</span><i>Soon</i></button>
          </div>
        </header>
        <nav class="tl-filters seg" data-key="tlcat" aria-label="Template type"><span class="thumb"></span>${CATS.map(([id, l]) => `<button data-cat="${id}">${l}</button>`).join("")}</nav>
        <div class="tl-grid" id="tlGrid" role="list"></div>
      </div>
      <div class="mk" id="mk" hidden></div>`;
    renderGrid("all");
  }

  let curCat = "all";
  function renderGrid(cat, animate = true) {
    curCat = cat;
    const grid = $("#tlGrid");
    const list = TEMPLATES.filter((t) => cat === "all" || t.cat === cat);
    grid.innerHTML = list.map((t, k) => {
      const saved = store.get(t.id);
      const v = { ...defaults(t), ...(saved || {}) };
      const tall = t.h / t.w > 1.3;
      return `
        <button class="tl-card${animate ? " rise" : ""}${tall ? " tall" : ""}" role="listitem" data-tpl="${t.id}" style="--d:${k}">
          <span class="tl-art"><img src="${uriOf(svgOf(t, v, { w: Math.round(t.w / 4), h: Math.round(t.h / 4) }))}" alt="" draggable="false"><span class="tl-sheen"></span></span>
          <span class="tl-meta"><span class="tl-name">${esc(t.name)}</span><span class="tl-size">${t.w} × ${t.h}</span></span>
          <span class="tl-tag">${esc(t.tag)}</span>
          ${saved ? `<span class="tl-edited">Edited</span>` : ""}
        </button>`;
    }).join("");
    const seg = $(".tl-filters");
    const idx = CATS.findIndex(([id]) => id === cat);
    seg.style.setProperty("--n", CATS.length);
    seg.style.setProperty("--i", idx);
    $$("button", seg).forEach((b, k) => b.setAttribute("aria-pressed", k === idx));
  }

  /* ---------- Switching between Icons and Tools ---------- */
  function setView(tools, { push = true } = {}) {
    if (tools === open) return;
    open = tools;
    if (tools && !view.childElementCount) renderShell();
    document.body.classList.toggle("tools-open", tools);
    view.hidden = false;
    view.setAttribute("aria-hidden", String(!tools));
    stage.inert = tools;
    view.inert = !tools;
    $$("[data-nav]", nav).forEach((b) => b.setAttribute("aria-current", String((b.dataset.nav === "tools") === tools)));
    nav.style.setProperty("--i", tools ? 1 : 0);
    if (push) history.replaceState(null, "", tools ? "#tools" : location.pathname + location.search);
    if (!tools) closeEditor(false);
  }
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("[data-nav]");
    if (b) setView(b.dataset.nav === "tools");
  });

  view.addEventListener("click", (e) => {
    const f = e.target.closest(".tl-filters [data-cat]");
    if (f) { renderGrid(f.dataset.cat); return; }
    const card = e.target.closest(".tl-card");
    if (card) openEditor(card.dataset.tpl, card);
  });
  // a little 3D tilt toward the pointer on template cards
  view.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".tl-card");
    if (!card || reduce.matches || e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
  });
  view.addEventListener("pointerout", (e) => {
    const card = e.target.closest?.(".tl-card");
    if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
  });

  /* ---------- Editor ---------- */
  const E = { t: null, v: null, hist: [], hi: -1, sel: null, zoom: "fit", saveT: 0 };

  function openEditor(id, fromCard) {
    const t = TPL[id];
    if (!t) return;
    E.t = t;
    E.v = { ...defaults(t), ...(store.get(t.id) || {}) };
    E.hist = [JSON.stringify(E.v)];
    E.hi = 0;
    E.sel = null;
    const mk = $("#mk");
    mk.innerHTML = editorHTML(t);
    mk.hidden = false;
    renderFields();
    paint();
    history.replaceState(null, "", "#tools/" + id);
    requestAnimationFrame(() => {
      mk.classList.add("open");
      fit();
      // the card's thumbnail flies into the canvas
      const from = fromCard && $(".tl-art img", fromCard);
      const to = $("#mkCanvas");
      if (from && to && !reduce.matches) {
        const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
        const fly = from.cloneNode();
        fly.className = "mk-fly";
        Object.assign(fly.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
        document.body.appendChild(fly);
        to.style.opacity = 0;
        fly.animate([
          { transform: "none", borderRadius: "14px" },
          { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width}, ${b.height / a.height})`, borderRadius: "4px" },
        ], { duration: 620, easing: EASE, fill: "forwards" }).onfinish = () => { to.style.opacity = ""; fly.remove(); };
      }
    });
    setTimeout(() => $(".mk-back", mk)?.focus({ preventScroll: true }), 50);
  }

  function closeEditor(updateHash = true) {
    const mk = $("#mk");
    if (!mk || mk.hidden) return;
    mk.classList.remove("open");
    closeExport();
    setTimeout(() => { mk.hidden = true; mk.innerHTML = ""; }, reduce.matches ? 0 : 420);
    if (updateHash) history.replaceState(null, "", "#tools");
    renderGrid(curCat, false);
  }

  function editorHTML(t) {
    return `
      <header class="mk-bar">
        <button class="mk-back" aria-label="Back to templates">${glyph("back")}<span>Templates</span></button>
        <div class="mk-title"><strong>${esc(t.name)}</strong><span>${t.w} × ${t.h} · <span id="mkSaved">Saved</span></span></div>
        <div class="mk-actions">
          <button class="mk-ic" data-act="undo" aria-label="Undo" title="Undo (⌘Z)">${glyph("undo")}</button>
          <button class="mk-ic" data-act="redo" aria-label="Redo" title="Redo (⇧⌘Z)">${glyph("redo")}</button>
          <button class="mk-ic" data-act="fit" aria-label="Fit to screen" title="Fit (0)">${glyph("fit")}</button>
          <button class="mk-ic" data-act="reset" aria-label="Reset template" title="Reset all content">${glyph("reset")}</button>
          <button class="mk-export" data-act="export">${glyph("download")}<span>Export</span></button>
        </div>
      </header>
      <div class="mk-body">
        <aside class="mk-panel" id="mkPanel" aria-label="Content"></aside>
        <div class="mk-stage" id="mkStage">
          <div class="mk-canvas" id="mkCanvas"></div>
          <div class="mk-hover" id="mkHover"></div>
          <div class="mk-sel" id="mkSel"><span></span></div>
          <p class="mk-hint">Click anything to edit it · double-click text to type on the canvas</p>
        </div>
      </div>
      <div class="mk-pop bz" id="mkPop" hidden></div>`;
  }

  // Build the content panel from the template's fields
  function renderFields() {
    const groups = [];
    for (const f of E.t.fields) {
      const g = f.group || (f.type === "image" ? "Media" : f.type === "icon" || f.id === "iconStyle" ? "Icon" : "Text");
      let grp = groups.find((x) => x.name === g);
      if (!grp) groups.push((grp = { name: g, fields: [] }));
      grp.fields.push(f);
    }
    const order = ["Text", "Media", "Icon", "Colours"];
    groups.sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
    $("#mkPanel").innerHTML = groups.map((g) => `
      <section class="mk-group"><h3>${g.name}</h3>
        ${g.name === "Colours" ? `<div class="mk-colours">${g.fields.map(fieldHTML).join("")}</div>` : g.fields.map(fieldHTML).join("")}
      </section>`).join("");
  }
  function fieldHTML(f) {
    const v = E.v[f.id];
    const head = `<label class="mk-label" for="mkf-${f.id}">${esc(f.label)}</label>`;
    switch (f.type) {
      case "text": return `<div class="mk-field" data-field="${f.id}">${head}<input id="mkf-${f.id}" type="text" value="${esc(v)}" data-input="${f.id}" spellcheck="false"></div>`;
      case "textarea": return `<div class="mk-field" data-field="${f.id}">${head}<textarea id="mkf-${f.id}" rows="2" data-input="${f.id}" spellcheck="false">${esc(v)}</textarea></div>`;
      case "color": return `<div class="mk-field mk-color" data-field="${f.id}"><label class="mk-swatch" style="--c:${esc(v)}"><input id="mkf-${f.id}" type="color" value="${esc(v)}" data-input="${f.id}" aria-label="${esc(f.label)}"></label><span>${esc(f.label)}<code>${esc(String(v).toUpperCase())}</code></span></div>`;
      case "select": return `<div class="mk-field" data-field="${f.id}">${head}<div class="mk-seg seg" data-select="${f.id}" style="--n:${f.options.length};--i:${Math.max(0, f.options.findIndex(([o]) => o === v))}"><span class="thumb"></span>${f.options.map(([o, l]) => `<button data-v="${o}" aria-pressed="${o === v}">${esc(l)}</button>`).join("")}</div></div>`;
      case "image": return `<div class="mk-field" data-field="${f.id}">${head}
          <label class="mk-drop${v ? " has" : ""}" data-drop="${f.id}">
            ${v ? `<img src="${v}" alt="">` : `<span class="mk-drop-ic">${glyph("image")}</span>`}
            <span class="mk-drop-t">${v ? "Replace image" : "Drop an image or browse"}</span>
            <input type="file" accept="image/*" data-file="${f.id}" hidden>
          </label>
          ${v ? `<button class="mk-link" data-clear="${f.id}">Use the placeholder</button>` : ""}</div>`;
      case "icon": return `<div class="mk-field" data-field="${f.id}">${head}
          <div class="mk-iconpick"><input type="search" placeholder="Search ${D.icons.length} icons" data-iconq="${f.id}" aria-label="Search icons">
          <div class="mk-icons" data-icons="${f.id}">${iconChoices(f.id, "")}</div></div></div>`;
    }
    return "";
  }
  function iconChoices(fid, q) {
    q = q.trim().toLowerCase();
    const style = E.v.iconStyle || "glass";
    const list = D.icons.filter((i) => !q || i.name.includes(q) || (i.tags || []).some((t) => t.startsWith(q))).slice(0, 40);
    return list.map((i) => `<button data-pick="${fid}" data-name="${i.name}" aria-pressed="${E.v[fid] === i.name}" title="${i.name}">
      <img src="${uriOf(GL.render(i, { style, theme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" }))}" alt="${i.name}" loading="lazy"></button>`).join("") ||
      `<p class="mk-none">No icons match “${esc(q)}”.</p>`;
  }

  // Draw the template into the canvas (inline SVG so clicks can find fields)
  function paint() {
    const c = $("#mkCanvas");
    if (!c) return;
    c.innerHTML = svgOf(E.t, E.v);
    const svg = $("svg", c);
    svg.removeAttribute("width"); svg.removeAttribute("height");
    c.style.aspectRatio = `${E.t.w} / ${E.t.h}`;
    placeSel();
  }

  function set(id, value, { record = true, repaintField = false } = {}) {
    if (E.v[id] === value) return;
    E.v[id] = value;
    if (record) commit();
    paint();
    if (repaintField) refreshField(id);
    if (id === "iconStyle") $$("[data-icons]").forEach((el) => { el.innerHTML = iconChoices(el.dataset.icons, $(`[data-iconq="${el.dataset.icons}"]`)?.value || ""); });
    autosave();
  }
  // collapse rapid typing into one history step
  let commitT = 0;
  function commit() {
    clearTimeout(commitT);
    commitT = setTimeout(() => {
      const snap = JSON.stringify(E.v);
      if (snap === E.hist[E.hi]) return;
      E.hist = E.hist.slice(0, E.hi + 1);
      E.hist.push(snap);
      if (E.hist.length > 80) E.hist.shift();
      E.hi = E.hist.length - 1;
      syncHistory();
    }, 280);
  }
  function step(d) {
    clearTimeout(commitT);
    const snap = JSON.stringify(E.v);
    if (snap !== E.hist[E.hi]) { E.hist = E.hist.slice(0, E.hi + 1); E.hist.push(snap); E.hi = E.hist.length - 1; }
    const n = E.hi + d;
    if (n < 0 || n >= E.hist.length) { nudge(d < 0 ? "undo" : "redo"); return; }
    E.hi = n;
    E.v = JSON.parse(E.hist[n]);
    renderFields(); paint(); autosave(); syncHistory();
    if (E.sel) selectField(E.sel, { scroll: false });
  }
  function syncHistory() {
    const u = $('[data-act="undo"]'), r = $('[data-act="redo"]');
    if (u) u.disabled = E.hi <= 0 && JSON.stringify(E.v) === E.hist[0];
    if (r) r.disabled = E.hi >= E.hist.length - 1;
  }
  function nudge(act) { $(`[data-act="${act}"]`)?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "none" }], { duration: 260 }); }
  function autosave() {
    const s = $("#mkSaved");
    if (s) { s.textContent = "Saving…"; s.classList.add("busy"); }
    clearTimeout(E.saveT);
    E.saveT = setTimeout(() => {
      const ok = store.set(E.t.id, E.v);
      if (s) { s.textContent = ok ? "Saved" : "Too large to autosave"; s.classList.remove("busy"); }
    }, 500);
  }
  function refreshField(id) {
    const el = $(`[data-field="${id}"]`);
    const f = E.t.fields.find((x) => x.id === id);
    if (el && f) { const tmp = document.createElement("div"); tmp.innerHTML = fieldHTML(f); el.replaceWith(tmp.firstElementChild); }
  }

  /* ---------- Selection on the canvas ---------- */
  function boxOf(id) {
    const els = $$(`#mkCanvas [data-f="${id}"]`);
    if (!els.length) return null;
    const st = $("#mkStage").getBoundingClientRect();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const el of els) { const q = el.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return { left: l - st.left + $("#mkStage").scrollLeft, top: t - st.top + $("#mkStage").scrollTop, width: r - l, height: b - t };
  }
  function place(el, box, label) {
    if (!box) { el.classList.remove("on"); return; }
    Object.assign(el.style, { left: box.left - 4 + "px", top: box.top - 4 + "px", width: box.width + 8 + "px", height: box.height + 8 + "px" });
    el.classList.add("on");
    if (label != null && el.firstElementChild) el.firstElementChild.textContent = label;
  }
  const labelOf = (id) => E.t.fields.find((f) => f.id === id)?.label || id;
  function placeSel() { if (E.sel) place($("#mkSel"), boxOf(E.sel), labelOf(E.sel)); }
  function selectField(id, { scroll = true } = {}) {
    E.sel = id;
    placeSel();
    $$(".mk-field.on").forEach((x) => x.classList.remove("on"));
    const fieldEl = $(`[data-field="${id}"]`);
    if (!fieldEl) return;
    fieldEl.classList.add("on");
    if (scroll) {
      fieldEl.scrollIntoView({ block: "nearest", behavior: reduce.matches ? "auto" : "smooth" });
      fieldEl.animate([{ boxShadow: "0 0 0 0 var(--mk-acc)" }, { boxShadow: "0 0 0 6px transparent" }], { duration: 700, easing: EASE });
    }
  }

  /* ---------- Inline text editing on the canvas ---------- */
  function inlineEdit(id) {
    const f = E.t.fields.find((x) => x.id === id);
    if (!f || (f.type !== "text" && f.type !== "textarea")) return false;
    const box = boxOf(id);
    if (!box) return false;
    const ta = document.createElement("textarea");
    ta.className = "mk-inline";
    ta.value = E.v[id];
    Object.assign(ta.style, { left: box.left - 6 + "px", top: box.top - 6 + "px", width: Math.max(220, box.width + 12) + "px", height: Math.max(48, box.height + 12) + "px" });
    $("#mkStage").appendChild(ta);
    ta.focus();
    ta.select();
    const done = (keep) => {
      if (!ta.isConnected) return;
      if (keep) { set(id, ta.value); refreshField(id); selectField(id, { scroll: false }); }
      ta.remove();
    };
    ta.addEventListener("input", () => { E.v[id] = ta.value; paint(); });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); done(true); }
      if (e.key === "Enter" && (f.type === "text" || e.metaKey || e.ctrlKey)) { e.preventDefault(); done(true); }
    });
    ta.addEventListener("blur", () => done(true));
    return true;
  }

  /* ---------- Fit / zoom ---------- */
  function fit() {
    const st = $("#mkStage"), c = $("#mkCanvas");
    if (!st || !c) return;
    const pad = matchMedia("(max-width: 860px)").matches ? 24 : 64;
    const w = st.clientWidth - pad * 2, h = st.clientHeight - pad * 2 - 30;
    const s = Math.min(w / E.t.w, h / E.t.h);
    c.style.width = Math.max(120, E.t.w * s) + "px";
    requestAnimationFrame(placeSel);
  }
  addEventListener("resize", () => { if (E.t && !$("#mk")?.hidden) fit(); });

  /* ---------- Export ---------- */
  const EX = { fmt: "png", size: "4k", transparent: false };
  function exportSizes() {
    const long = Math.max(E.t.w, E.t.h), k4 = 3840 / long;
    return [["1x", "1×", 1], ["2x", "2×", 2], ["4k", "4K", k4]].map(([id, l, s]) => [id, l, s, Math.round(E.t.w * s), Math.round(E.t.h * s)]);
  }
  function renderExport() {
    const pop = $("#mkPop");
    const sizes = exportSizes();
    pop.innerHTML = `<div class="bz-in">
      <div class="mk-pop-h"><strong>Export</strong><button class="mk-ic sm" data-act="close-export" aria-label="Close">${glyph("close")}</button></div>
      <div class="mk-label">Format</div>
      <div class="mk-seg seg" data-ex="fmt" style="--n:2;--i:${EX.fmt === "png" ? 0 : 1}"><span class="thumb"></span><button data-v="png" aria-pressed="${EX.fmt === "png"}">PNG</button><button data-v="svg" aria-pressed="${EX.fmt === "svg"}">SVG</button></div>
      <div class="mk-label">Size</div>
      <div class="mk-sizes${EX.fmt === "svg" ? " off" : ""}">${sizes.map(([id, l, , w, h]) => `<button data-ex-size="${id}" aria-pressed="${EX.size === id}"><b>${l}</b><span>${w} × ${h}</span></button>`).join("")}</div>
      <label class="mk-toggle"><input type="checkbox" data-ex-transparent ${EX.transparent ? "checked" : ""}><span class="mk-sw"></span>Transparent background</label>
      <button class="mk-go" data-act="download"><span class="mk-go-t">${glyph("download")}<span>Download ${EX.fmt.toUpperCase()}</span></span><span class="mk-go-bar"></span></button>
      <p class="mk-note">${EX.fmt === "svg" ? "Vector, any size. Icons with blur effects render best in browsers and design tools." : `${sizes.find(([id]) => id === EX.size)[3]} × ${sizes.find(([id]) => id === EX.size)[4]} px PNG`}</p>
    </div>`;
  }
  function openExport() {
    const pop = $("#mkPop");
    if (!pop.hidden) { closeExport(); return; }
    renderExport();
    pop.hidden = false;
    pop.animate([{ opacity: 0, transform: "translateY(-8px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: SPRING });
  }
  function closeExport() { const pop = $("#mkPop"); if (pop) pop.hidden = true; }
  async function download() {
    const go = $(".mk-go");
    if (!go || go.classList.contains("busy")) return;
    go.classList.add("busy");
    const name = `${E.t.id}-${EX.fmt === "svg" ? "vector" : EX.size}`;
    try {
      const svg = svgOf(E.t, E.v, { transparent: EX.transparent });
      let blob;
      if (EX.fmt === "svg") blob = new Blob([svg], { type: "image/svg+xml" });
      else {
        const [, , s] = exportSizes().find(([id]) => id === EX.size);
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
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${name}.${EX.fmt}` });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      go.classList.add("done");
      $(".mk-go-t span", go).textContent = "Downloaded";
      setTimeout(() => { go.classList.remove("busy", "done"); const t = $(".mk-go-t span", go); if (t) t.textContent = `Download ${EX.fmt.toUpperCase()}`; }, 1600);
    } catch (err) {
      console.error(err);
      go.classList.remove("busy");
      $(".mk-go-t span", go).textContent = "Export failed, try again";
    }
  }

  /* ---------- Editor events ---------- */
  view.addEventListener("click", (e) => {
    if (!E.t || $("#mk").hidden) return;
    if (e.target.closest(".mk-back")) { closeEditor(); return; }
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "undo") return step(-1);
    if (act === "redo") return step(1);
    if (act === "fit") return fit();
    if (act === "export") return openExport();
    if (act === "close-export") return closeExport();
    if (act === "download") return download();
    if (act === "reset") {
      E.v = defaults(E.t); commit(); renderFields(); paint(); autosave();
      return;
    }
    const exf = e.target.closest("[data-ex] button");
    if (exf) { EX.fmt = exf.dataset.v; renderExport(); return; }
    const exs = e.target.closest("[data-ex-size]");
    if (exs) { EX.size = exs.dataset.exSize; if (EX.fmt === "svg") EX.fmt = "png"; renderExport(); return; }
    const sel = e.target.closest("[data-select] button");
    if (sel) {
      const id = sel.closest("[data-select]").dataset.select;
      set(id, sel.dataset.v);
      const seg = sel.closest("[data-select]"), btns = $$("button", seg);
      seg.style.setProperty("--i", btns.indexOf(sel));
      btns.forEach((b) => b.setAttribute("aria-pressed", b === sel));
      selectField(id, { scroll: false });
      return;
    }
    const pick = e.target.closest("[data-pick]");
    if (pick) {
      set(pick.dataset.pick, pick.dataset.name);
      $$(`[data-pick="${pick.dataset.pick}"]`).forEach((b) => b.setAttribute("aria-pressed", b === pick));
      pick.animate([{ transform: "scale(.85)" }, { transform: "scale(1.08)" }, { transform: "none" }], { duration: 380, easing: SPRING });
      selectField(pick.dataset.pick, { scroll: false });
      return;
    }
    const clr = e.target.closest("[data-clear]");
    if (clr) { set(clr.dataset.clear, "", { repaintField: true }); return; }
    // click on the canvas selects the field under the pointer
    const hit = e.target.closest("#mkCanvas [data-f]");
    if (hit) { selectField(hit.dataset.f); return; }
    if (e.target.closest("#mkStage") && !e.target.closest(".mk-inline")) { E.sel = null; $("#mkSel").classList.remove("on"); }
    if (!e.target.closest("#mkPop") && !e.target.closest('[data-act="export"]')) closeExport();
  });
  view.addEventListener("dblclick", (e) => {
    const hit = e.target.closest("#mkCanvas [data-f]");
    if (hit) inlineEdit(hit.dataset.f);
  });
  view.addEventListener("pointermove", (e) => {
    const hov = $("#mkHover");
    if (!hov) return;
    const hit = e.target.closest?.("#mkCanvas [data-f]");
    place(hov, hit && hit.dataset.f !== E.sel ? boxOf(hit.dataset.f) : null);
  });
  view.addEventListener("input", (e) => {
    const t = e.target;
    if (t.matches("[data-input]")) {
      const id = t.dataset.input;
      set(id, t.value);
      if (t.type === "color") {
        const sw = t.closest(".mk-swatch"); sw.style.setProperty("--c", t.value);
        const code = $("code", t.closest(".mk-field")); if (code) code.textContent = t.value.toUpperCase();
      }
      selectField(id, { scroll: false });
    }
    if (t.matches("[data-iconq]")) $(`[data-icons="${t.dataset.iconq}"]`).innerHTML = iconChoices(t.dataset.iconq, t.value);
    if (t.matches("[data-ex-transparent]")) EX.transparent = t.checked;
  });
  view.addEventListener("focusin", (e) => { const f = e.target.closest?.("[data-field]"); if (f && E.t) selectField(f.dataset.field, { scroll: false }); });
  // images: browse or drop
  function readImage(id, file) {
    if (!file || !file.type.startsWith("image/")) return;
    const r = new FileReader();
    r.onload = () => { set(id, r.result, { repaintField: true }); selectField(id, { scroll: false }); };
    r.readAsDataURL(file);
  }
  view.addEventListener("change", (e) => { if (e.target.matches("[data-file]")) readImage(e.target.dataset.file, e.target.files[0]); });
  view.addEventListener("dragover", (e) => {
    const d = e.target.closest?.("[data-drop]");
    if (d || e.target.closest?.("#mkStage")) { e.preventDefault(); d?.classList.add("over"); }
  });
  view.addEventListener("dragleave", (e) => e.target.closest?.("[data-drop]")?.classList.remove("over"));
  view.addEventListener("drop", (e) => {
    const d = e.target.closest?.("[data-drop]");
    // dropping on the canvas fills the image slot under the pointer, or the first one
    const hit = e.target.closest?.("#mkCanvas [data-f]");
    const imgField = (id) => E.t.fields.find((f) => f.id === id && f.type === "image");
    const target = d?.dataset.drop || (hit && imgField(hit.dataset.f) && hit.dataset.f) || E.t?.fields.find((f) => f.type === "image")?.id;
    if (!target || !(d || e.target.closest?.("#mkStage"))) return;
    e.preventDefault();
    d?.classList.remove("over");
    readImage(target, e.dataTransfer.files[0]);
  });

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    if (!open) return;
    const mod = e.metaKey || e.ctrlKey, typing = !!e.target.matches?.("input, textarea");
    const editing = E.t && !$("#mk").hidden;
    // Only swallow keys the icon library would otherwise act on; everything else reaches its target
    if (e.key === "Escape") {
      e.stopImmediatePropagation();
      const inline = e.target.closest?.(".mk-inline");
      if (inline) inline.blur();                       // commits the inline edit
      else if (editing && !$("#mkPop").hidden) closeExport();
      else if (editing) closeEditor();
      else setView(false);
      return;
    }
    if ((mod && e.key.toLowerCase() === "k") || (!typing && e.key === "/")) { e.stopImmediatePropagation(); return; }
    if (!editing) return;
    if (mod && e.key.toLowerCase() === "z" && !typing) { e.preventDefault(); e.stopImmediatePropagation(); step(e.shiftKey ? 1 : -1); return; }
    if (mod && e.key.toLowerCase() === "e") { e.preventDefault(); e.stopImmediatePropagation(); openExport(); return; }
    if (!typing && !mod && e.key === "0") fit();
  }, true);

  /* ---------- Boot ---------- */
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === "tools" || h.startsWith("tools/")) {
    setView(true, { push: false });
    const id = h.split("/")[1];
    if (TPL[id]) openEditor(id);
  } else {
    view.inert = true;
    view.setAttribute("aria-hidden", "true");
  }
  window.GlossLineTools = { TEMPLATES, open: () => setView(true), close: () => setView(false) };
})();

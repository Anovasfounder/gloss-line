/* GlossLine Icons · interface logic. No dependencies. */
(() => {
  /* Your links: replace the handles to point the About card at your profiles */
  const SOCIAL = {
    linkedin: "https://www.linkedin.com/in/your-handle",
    x: "https://x.com/your-handle",
    instagram: "https://www.instagram.com/your-handle",
  };

  const D = window.GLOSSLINE_DATA;
  const GL = window.GlossLine;
  const styles = GL.styles;
  // Home presets; Original (brandOnly) is offered only inside the Brands folder
  const PRESETS = styles.filter((st) => !st.brandOnly);
  const pickerStyles = () => (S.cat === "brands" ? styles : PRESETS);
  const ICONS = D.icons;
  const BY = Object.fromEntries(ICONS.map((i) => [i.name, i]));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  function showIn(container, item, axis = "top") {
    const outer = container.getBoundingClientRect();
    const inner = item.getBoundingClientRect();
    const end = axis === "top" ? "bottom" : "right";
    const inset = 8;
    const startDelta = inner[axis] - outer[axis] - inset;
    const endDelta = inner[end] - outer[end] + inset;
    const delta = startDelta < 0 ? startDelta : Math.max(0, endDelta);
    if (delta) container.scrollBy({ [axis]: delta });
  }
  const mqDark = matchMedia("(prefers-color-scheme: dark)");
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

  document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
  document.addEventListener("wheel", (e) => {
    if (e.ctrlKey) e.preventDefault();
  }, { passive: false });
  document.addEventListener("contextmenu", (e) => {
    const fromTouch = e.pointerType === "touch" || e.sourceCapabilities?.firesTouchEvents;
    if (fromTouch && !e.target.closest("input, textarea")) e.preventDefault();
  });

  /* ---------- UI glyphs: GlossLine Line grammar on the 128 grid ---------- */
  const UI = {
    search: ["M20 56A36 36 0 1 0 92 56A36 36 0 1 0 20 56Z", "M83 83L108 108"],
    close: ["M36 36L92 92", "M92 36L36 92"],
    check: ["M28 66L52 90L100 38"],
    chevron: ["M50 28L86 64L50 100"],
    download: ["M64 18V80", "M38 56L64 82L90 56", "M24 108H104"],
    copy: ["M46 40V34A18 18 0 0 1 64 16H94A18 18 0 0 1 112 34V74A18 18 0 0 1 94 92H82",
           "M34 40H64A18 18 0 0 1 82 58V94A18 18 0 0 1 64 112H34A18 18 0 0 1 16 94V58A18 18 0 0 1 34 40Z"],
    image: ["M40 22H88A20 20 0 0 1 108 42V86A20 20 0 0 1 88 106H40A20 20 0 0 1 20 86V42A20 20 0 0 1 40 22Z",
            "M22 94L48 70C52 66 56 66 60 70L76 86", "M70 80L80 72C84 68 88 68 92 72L106 86", { f: "M74 46A8 8 0 1 0 90 46A8 8 0 1 0 74 46Z" }],
    heart: ["M64 108C60 108 17 82 17 50C17 33 29 22 43 22C52 22 60 27 64 35C68 27 76 22 85 22C99 22 111 33 111 50C111 82 68 108 64 108Z"],
    heartFill: [{ f: "M64 108C60 108 17 82 17 50C17 33 29 22 43 22C52 22 60 27 64 35C68 27 76 22 85 22C99 22 111 33 111 50C111 82 68 108 64 108Z" }],
    moon: ["M104 78A44 44 0 1 1 50 24A34 34 0 0 0 104 78Z"],
    sun: ["M44 64A20 20 0 1 0 84 64A20 20 0 1 0 44 64Z", "M64 14V22", "M64 106V114", "M14 64H22", "M106 64H114", "M29 29L35 35", "M93 93L99 99", "M29 99L35 93", "M93 35L99 29"],
    archive: ["M24 46H104V90A18 18 0 0 1 86 108H42A18 18 0 0 1 24 90Z", "M22 22H106A6 6 0 0 1 112 28V40A6 6 0 0 1 106 46H22A6 6 0 0 1 16 40V28A6 6 0 0 1 22 22Z", "M54 68H74"],
    grid: ["M20 20H108V108H20Z", "M64 20V108", "M20 64H108"],
    shuffle: ["M18 40H38C56 40 64 88 82 88H106", "M94 76L106 88L94 100", "M18 88H38C46 88 51 80 55 72", "M73 56C77 48 82 40 90 40H106", "M94 28L106 40L94 52"],
    clock: ["M18 64A46 46 0 1 0 110 64A46 46 0 1 0 18 64Z", "M64 38V64L82 76"],
    small: ["M40 40H88V88H40Z"],
    large: ["M20 20H108V108H20Z"],
  };
  const glyph = (name) => {
    const ps = UI[name].map((p) => (typeof p === "string" ? `<path d="${p}"/>` : `<path class="f" d="${p.f}"/>`)).join("");
    return `<svg class="g" viewBox="0 0 128 128" aria-hidden="true">${ps}</svg>`;
  };
  const fillGlyphs = (root = document) => $$("[data-ui]", root).forEach((el) => { el.innerHTML = glyph(el.dataset.ui); });

  // A line glyph rendered as an image, for folder symbols without an icon (Recents).
  const clockIcon = { name: "recents", line: UI.clock, back: [], front: [], marks: [] };

  /* ---------- State ---------- */
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem("gl." + k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem("gl." + k, JSON.stringify(v)); } catch {} },
  };
  const prefs = store.get("prefs", {});
  const S = {
    style: GL.getStyle(prefs.style).id,
    canvas: prefs.canvas || (mqDark.matches ? "dark" : "light"),
    color: prefs.color || (prefs.accent ? "accent" : "none"),
    png: prefs.png || 1024,
    isz: prefs.isz || 56,
    grid: false,
    pad: prefs.pad ?? 0,
    frame: prefs.frame || "none",
    fmt: prefs.fmt || "png",
    backdrop: prefs.backdrop || null,
    tab: "customize",
    view: "presets",   // home level: "presets" (pick a look) or "folders" (browse it)
    cat: "all",
    q: "",
    sel: null,
    favs: store.get("favs", []).filter((n) => BY[n]),
    recents: store.get("recents", []).filter((n) => BY[n]),
    recentsAt: store.get("recentsAt", 0),
  };
  const savePrefs = () => store.set("prefs", { style: S.style, canvas: S.canvas, color: S.color, png: S.png, isz: S.isz,
    pad: S.pad, frame: S.frame, fmt: S.fmt, backdrop: S.backdrop });

  // Preview / export backdrops. Each one implies the icon theme that reads on it.
  const BACKDROPS = [
    { id: "white", label: "White", css: "#ffffff", fill: "#ffffff", theme: "light" },
    { id: "mist", label: "Mist", css: "#f2f2f5", fill: "#f2f2f5", theme: "light" },
    { id: "sand", label: "Sand", css: "#f3eee6", fill: "#f3eee6", theme: "light" },
    { id: "graphite", label: "Graphite", css: "#1c1c1e", fill: "#1c1c1e", theme: "dark" },
    { id: "ink", label: "Ink", css: "#000000", fill: "#000000", theme: "dark" },
    { id: "clear", label: "Transparent", css: "checker", fill: "#ffffff", theme: "light" },
  ];
  const BD = Object.fromEntries(BACKDROPS.map((b) => [b.id, b]));
  if (!BD[S.backdrop]) S.backdrop = S.canvas === "dark" ? "graphite" : "white";
  S.canvas = BD[S.backdrop].theme;
  const ui = () => (mqDark.matches ? "dark" : "light");

  const CATS = [
    { id: "all", label: "All icons", symbol: "folder", blurb: "Every icon in the family" },
    ...D.categories,
    { id: "favorites", label: "Favorites", symbol: "heart", blurb: "Icons you saved" },
    { id: "recents", label: "Recents", symbol: null, blurb: "Recently copied or downloaded" },
  ];
  const CAT = Object.fromEntries(CATS.map((c) => [c.id, c]));

  /* ---------- Rendering helpers ---------- */
  const uriCache = new Map();
  const uriCacheLimit = ICONS.length * 5;
  function uri(icon, o = {}) {
    const style = o.style || S.style, theme = o.theme || S.canvas, accent = o.accent ?? accentFor(icon, style);
    const k = `${icon.name}|${style}|${theme}|${accent}`;
    if (!uriCache.has(k)) {
      if (uriCache.size >= uriCacheLimit) uriCache.delete(uriCache.keys().next().value);
      uriCache.set(k, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(GL.render(icon, { style, theme, accent })));
    }
    return uriCache.get(k);
  }
  /* ---------- Colour ---------- */
  const COLOURS = [
    { id: "none", label: "Mono" },
    { id: "brand", label: "Brand colour" },
    { id: "accent", label: "GlossLine blue" },
    { id: "#ff453a", label: "Red" },
    { id: "#ff9f0a", label: "Orange" },
    { id: "#ffcc00", label: "Yellow" },
    { id: "#30d158", label: "Green" },
    { id: "#40c8e0", label: "Teal" },
    { id: "#5e5ce6", label: "Indigo" },
    { id: "#bf5af2", label: "Purple" },
    { id: "#ff375f", label: "Pink" },
  ];
  const hexToRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgbToHex = (r) => "#" + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const x = hexToRgb(a), y = hexToRgb(b); return rgbToHex(x.map((v, i) => v + (y[i] - v) * t)); };
  // Three-stop material ramp from one colour, matching the shape of the GlossLine accent
  const tintStops = (hex) => [mix(hex, "#ffffff", 0.22), hex, mix(hex, "#000000", 0.42)];
  const accentArg = (c = S.color) => (c === "none" || c === "brand" ? false : c === "accent" ? true : tintStops(c));
  // "Brand colour" depends on the icon: Original paints the logo's own hue, the
  // other presets tint their back layer with it, and non-brand icons stay mono.
  const accentFor = (icon, style = S.style, c = S.color) => {
    if (c !== "brand") return accentArg(c);
    if (!icon || !icon.brand) return false;
    return style === "original" ? "brand" : tintStops(icon.brand.hex);
  };
  // Shuffle: alternate between the curated hues and fresh random ones, never repeating the current colour
  const hslToHex = (h, sat, l) => {
    sat /= 100; l /= 100;
    const f = (n) => { const k = (n + h / 30) % 12, a = sat * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return rgbToHex([f(0) * 255, f(8) * 255, f(4) * 255]);
  };
  let lastHue = -1;
  function randomColour() {
    const curated = COLOURS.filter((c) => c.id.startsWith("#") && c.id !== S.color).map((c) => c.id);
    if (Math.random() < 0.4) return curated[Math.floor(Math.random() * curated.length)];
    let h;
    do { h = Math.floor(Math.random() * 360); } while (lastHue >= 0 && Math.abs(((h - lastHue + 540) % 360) - 180) < 40);
    lastHue = h;
    return hslToHex(h, 72 + Math.random() * 16, 50 + Math.random() * 8);
  }
  function shuffleColour(btn) {
    let c;
    do { c = randomColour(); } while (c === S.color);
    setPref("color", c);
    toast(`Colour ${colourLabel(c)}`);
    const dot = btn && $(".accent-dot", btn);
    dot?.animate([{ transform: "scale(.4) rotate(-120deg)" }, { transform: "scale(1.15) rotate(10deg)" }, { transform: "scale(1)" }],
      { duration: 520, easing: "cubic-bezier(.34,1.4,.64,1)" });
  }

  const nativeLabel = () => GL.getStyle(S.style).native || "Mono";
  const colourLabel = (c = S.color) => (c === "none" ? nativeLabel() : (COLOURS.find((x) => x.id === c) || { label: c.toUpperCase() }).label);

  const svgText = (icon, o = {}) => GL.render(icon, { style: S.style, theme: S.canvas, accent: accentFor(icon, o.style || S.style), ...o });
  const dataURI = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  // Export SVG with the chosen container and padding (the icon itself is never altered)
  function framed(icon, size = 128, o = {}) {
    if (!S.pad && S.frame === "none") return svgText(icon, { ...o, size });
    const body = svgText(icon, { ...o, size: 128 }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    const p = +(128 * S.pad / 100).toFixed(2), w = +(128 - 2 * p).toFixed(2);
    const fill = BD[S.backdrop].fill;
    const bg = S.frame === "squircle" ? `<rect width="128" height="128" rx="29" fill="${fill}"/>`
      : S.frame === "circle" ? `<circle cx="64" cy="64" r="64" fill="${fill}"/>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128">${bg}` +
      `<svg x="${p}" y="${p}" width="${w}" height="${w}" viewBox="0 0 128 128">${body}</svg></svg>`;
  }
  const fileStem = (icon, o = {}) => {
    const st = o.style || S.style, th = o.theme || S.canvas, ac = o.accent ?? accentFor(icon, st);
    const cs = ac === true ? "-accent" : ac === "brand" || (Array.isArray(ac) && S.color === "brand") ? "-brand" : Array.isArray(ac) ? "-" + S.color.slice(1) : "";
    return `${icon.name}-${st}-${th}${cs}${!o.raw && S.frame !== "none" ? "-" + S.frame : ""}`;
  };
  const catIconURI = (c, theme = ui()) => (c.symbol && BY[c.symbol] ? uri(BY[c.symbol], { style: S.style, theme, accent: false }) : uri(clockIcon, { style: "line", theme, accent: false }));
  const catSymURI = (c) => uri(c.symbol && BY[c.symbol] ? BY[c.symbol] : clockIcon, { style: "line", theme: "light", accent: false });
  const title = (n) => n.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  function iconsIn(cat) {
    if (cat === "all") return ICONS;
    if (cat === "favorites") return S.favs.map((n) => BY[n]);
    if (cat === "recents") return S.recents.map((n) => BY[n]);
    return ICONS.filter((i) => i.category === cat);
  }

  function search(list, q) {
    q = q.trim().toLowerCase();
    if (!q) return list;
    const words = q.split(/\s+/);
    return list
      .map((i) => {
        const name = i.name.replace(/-/g, " ");
        const hay = [name, ...(i.tags || []), CAT[i.category]?.label.toLowerCase() || ""];
        let score = 0;
        for (const w of words) {
          let s = 0;
          if (name === w) s = 10;
          else if (name.startsWith(w)) s = 7;
          else if (name.includes(w)) s = 5;
          else if ((i.tags || []).some((t) => t.startsWith(w))) s = 4;
          else if (hay.some((h) => h.includes(w))) s = 2;
          if (!s) return null;
          score += s;
        }
        return { i, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.i.name.localeCompare(b.i.name))
      .map((r) => r.i);
  }

  /* ---------- Hero: bento of folders ---------- */
  // Each folder gets its own tint (Apple system hues, softened)
  const TINT = {
    all:           { c1: "#9b96b2", c2: "#5f5a74", f1: "rgba(190,184,208,.95)", f2: "rgba(128,122,150,.98)", glow: "rgba(95,90,116,.38)" },
    essentials:    { c1: "#8dbaff", c2: "#3d7cf5", f1: "rgba(160,200,255,.95)", f2: "rgba(78,136,250,.98)", glow: "rgba(61,124,245,.5)" },
    communication: { c1: "#8ae6b0", c2: "#25b066", f1: "rgba(168,238,196,.95)", f2: "rgba(52,192,114,.98)", glow: "rgba(37,176,102,.42)" },
    people:        { c1: "#c9b0ff", c2: "#8457ee", f1: "rgba(212,194,255,.95)", f2: "rgba(140,98,240,.98)", glow: "rgba(132,87,238,.42)" },
    files:         { c1: "#ffd969", c2: "#f0ae12", f1: "rgba(255,230,140,.95)", f2: "rgba(248,190,40,.98)", glow: "rgba(240,174,18,.45)" },
    time:          { c1: "#ffab98", c2: "#ee5238", f1: "rgba(255,188,174,.95)", f2: "rgba(244,104,82,.98)", glow: "rgba(238,82,56,.42)" },
    finance:       { c1: "#79dfe4", c2: "#129eac", f1: "rgba(156,232,236,.95)", f2: "rgba(34,176,190,.98)", glow: "rgba(18,158,172,.42)" },
    brands:        { c1: "#ffc98f", c2: "#ff8a1f", f1: "rgba(255,214,168,.95)", f2: "rgba(255,150,52,.98)", glow: "rgba(255,138,31,.45)" },
    favorites:     { c1: "#ffa8cb", c2: "#ee3f7c", f1: "rgba(255,190,214,.95)", f2: "rgba(242,90,142,.98)", glow: "rgba(238,63,124,.42)" },
    recents:       { c1: "#e6e6eb", c2: "#c6c6ce", f1: "rgba(252,252,253,.95)", f2: "rgba(228,228,234,.98)", glow: "rgba(0,0,0,.14)", light: true },
  };
  const tintOf = (id) => TINT[id] || TINT.all;
  const tintVars = (id) => { const t = tintOf(id); return `--c1:${t.c1};--c2:${t.c2};--f1:${t.f1};--f2:${t.f2};--glow:${t.glow};`; };
  const PILL = { essentials: "Core", communication: "Alerts", people: "Profiles", files: "Docs", time: "Dates", finance: "Pay", brands: "Logos", favorites: "Saved" };

  function ago(ts) {
    if (!ts) return "Empty";
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return "Just now";
    if (m < 60) return `Updated ${m}m`;
    const h = Math.round(m / 60);
    return h < 24 ? `Updated ${h}h` : `Updated ${Math.round(h / 24)}d`;
  }

  // paper slots: left, rotation, rest-y, hover-x, hover-y, hover-rotation, delay, width
  const SLOTS3 = [
    { l: "3%", r: "-11deg", y: "6cqw", hx: "-6cqw", hy: "-12cqw", hr: "-17deg", dl: 40, w: "34%" },
    { l: "31%", r: "-2deg", y: "0cqw", hx: "0cqw", hy: "-18cqw", hr: "-3deg", dl: 0, w: "38%" },
    { l: "56%", r: "9deg", y: "5cqw", hx: "6cqw", hy: "-11cqw", hr: "15deg", dl: 70, w: "40%" },
  ];
  const SLOTS5 = [
    { l: "0%", r: "-14deg", y: "10cqw", hx: "-7cqw", hy: "-4cqw", hr: "-20deg", dl: 90, w: "34%" },
    { l: "16%", r: "-7deg", y: "4cqw", hx: "-4cqw", hy: "-12cqw", hr: "-11deg", dl: 45, w: "28%" },
    { l: "35%", r: "0deg", y: "0cqw", hx: "0cqw", hy: "-17cqw", hr: "0deg", dl: 0, w: "30%" },
    { l: "55%", r: "7deg", y: "4cqw", hx: "4cqw", hy: "-12cqw", hr: "11deg", dl: 45, w: "28%" },
    { l: "66%", r: "13deg", y: "10cqw", hx: "7cqw", hy: "-4cqw", hr: "19deg", dl: 90, w: "34%" },
  ];

  const paperHTML = (p, item) => {
    const st = `--l:${p.l};--r:${p.r};--y:${p.y};--hx:${p.hx};--hy:${p.hy};--hr:${p.hr};--dl:${p.dl}ms;--pw:${p.w};`;
    if (item && item.icon) return `<div class="paper p-tile" style="${st}"><img src="${uri(item.icon, { style: S.style, theme: "light", accent: false })}" alt=""></div>`;
    return `<div class="paper p-doc" style="${st}"><i></i></div>`;
  };

  function folderHTML(c, big) {
    const list = iconsIn(c.id);
    let items, slots;
    if (big) {
      const pick = ["chat", "calendar", "home"].map((n) => BY[n]).filter(Boolean);
      slots = SLOTS5;
      items = [null, { icon: pick[0] }, { icon: pick[2] }, { icon: pick[1] }, null];
    } else {
      slots = SLOTS3;
      items = list.length
        ? [list[1] ? { icon: list[1] } : null, { icon: list[0] }, null]
        : [null, null, null];
    }
    // draw outer papers first so the centre one sits on top
    const order = big ? [0, 4, 1, 3, 2] : [0, 2, 1];
    const papers = order.map((k) => paperHTML(slots[k], items[k])).join("");

    const n = list.length;
    let left = `<span class="f-bubble">${n}</span>`;
    let right = PILL[c.id] ? `<span class="f-pill">${PILL[c.id]}${c.id === "favorites" && n ? ` · ${n}` : ""}</span>` : "";
    if (c.id === "recents") right = `<span class="f-pill">${ago(S.recentsAt)}${S.recentsAt ? '<i class="live"></i>' : ""}</span>`;
    if (big) {
      const av = ["heart", "wallet", "bell"].map((nm) => BY[nm]).filter(Boolean);
      left = `<span class="f-avatars">${av.map((i) => `<span><img src="${uri(i, { style: "line", theme: "light", accent: false })}" alt=""></span>`).join("")}</span>`;
      right = `<span class="f-pill">v${D.version}</span>`;
    }
    const stamp = c.id === "files" && BY.documents
      ? `<span class="f-stamp"><span class="f-stamp-in"><img src="${uri(BY.documents, { style: "glass", theme: "dark", accent: false })}" alt=""></span>
          <svg class="f-clip" viewBox="0 0 24 48" aria-hidden="true"><path d="M8 40V12a4 4 0 0 1 8 0v24a7 7 0 0 1-14 0V14"/></svg></span>`
      : "";

    return `
      <div class="folder${tintOf(c.id).light ? " is-light" : ""}">
        <div class="f-back"></div>
        <div class="f-papers">${papers}</div>
        <div class="f-front">
          <div class="f-row">${left}${right}</div>
          <img class="f-sym" src="${catSymURI(c)}" alt="">
          <span class="f-lines"></span>
          ${stamp}
        </div>
      </div>`;
  }

  function cardCount(c) {
    const n = iconsIn(c.id).length;
    if (c.id === "all") return `${plural(n, "icon")} · ${GL.getStyle(S.style).label}`;
    if (c.id === "brands") return plural(n, "logo");
    if (!n && c.id === "favorites") return "Nothing saved yet";
    if (!n && c.id === "recents") return "Nothing copied yet";
    return plural(n, "icon");
  }

  /* ---------- Home level 1: presets ---------- */
  // Each preset shows three icons on a stage lit for that material
  const SHOWCASE = {
    glass: ["chat", "home", "wallet"],
    line: ["calendar", "heart", "bell"],
    metal: ["lock", "settings", "key"],
    "3d": ["gift", "trophy", "camera"],
    glow: ["lightbulb", "sparkles", "headphones"],
    pixel: ["heart", "star", "folder"],
  };
  const stageTheme = (id) => (id === "glow" ? "dark" : ui());
  const BRAND_SHOWCASE = ["instagram", "whatsapp", "spotify", "youtube", "discord", "figma", "github"];

  function brandCardHTML(k) {
    const n = iconsIn("brands").length;
    const logos = BRAND_SHOWCASE.map((nm) => BY[nm]).filter(Boolean);
    return `
      <button class="card preset-card brand-card rise" data-brands style="--d:${k + 3}" aria-label="Open brand logos">
        <div class="pc-stage pc-brands">
          <div class="pc-logos">${logos.map((i, j) => `<img style="--j:${j - (logos.length - 1) / 2}" src="${uri(i, { style: "original", theme: ui(), accent: "brand" })}" alt="" draggable="false">`).join("")}</div>
          <span class="pc-badge">New</span>
        </div>
        <div class="card-meta">
          <span class="card-title">Brands</span>
          <span class="card-count">${plural(n, "logo")} · In every preset, plus the original in colour or black &amp; white</span>
        </div>
      </button>`;
  }

  function presetCardHTML(st, k) {
    const picks = (SHOWCASE[st.id] || []).map((n) => BY[n]).filter(Boolean);
    const [l, c, r] = picks.length >= 3 ? picks : ICONS.slice(0, 3);
    const img = (i, cls) => `<img class="pc-ic ${cls}" src="${uri(i, { style: st.id, theme: stageTheme(st.id), accent: false })}" alt="" draggable="false">`;
    const current = st.id === S.style;
    return `
      <button class="card preset-card rise" data-preset="${st.id}" style="--d:${k + 3}" aria-label="Open the ${st.label} preset"${current ? ' aria-current="true"' : ""}>
        <div class="pc-stage pc-${st.id}">
          ${img(l, "pc-l")}${img(r, "pc-r")}${img(c, "pc-c")}
          ${current ? '<span class="pc-badge">Last used</span>' : ""}
        </div>
        <div class="card-meta">
          <span class="card-title">${st.label}</span>
          <span class="card-count">${plural(ICONS.length, "icon")} · ${st.blurb}</span>
        </div>
      </button>`;
  }

  // The crumb above the folders: back to presets, plus a switcher between them
  function renderCrumb() {
    const crumb = $("#crumb");
    crumb.hidden = S.view !== "folders";
    if (crumb.hidden) return;
    crumb.innerHTML = `
      <button class="crumb-back" id="crumbBack" aria-label="Back to presets"><span data-ui="chevron"></span><span>Presets</span></button>
      <div class="seg crumb-seg" data-key="style" role="radiogroup" aria-label="Preset">${styleSegment(PRESETS)}</div>`;
    fillGlyphs(crumb);
    syncControls();
  }

  function renderBento() {
    const bento = $("#bento");
    bento.classList.toggle("is-presets", S.view === "presets");
    $("#stage").dataset.view = S.view;
    renderCrumb();
    if (S.view === "presets") {
      bento.setAttribute("aria-label", "Icon presets");
      bento.innerHTML = PRESETS.map(presetCardHTML).join("") + (iconsIn("brands").length ? brandCardHTML(PRESETS.length) : "");
      return;
    }
    bento.setAttribute("aria-label", `${GL.getStyle(S.style).label} folders`);
    bento.innerHTML = CATS.map((c, k) => cardHTML(c, k)).join("");
  }
  function cardHTML(c, k, rise = true) {
      const big = c.id === "all";
      return `
        <button class="card${rise ? " rise" : ""}${big ? " card--all" : ""}" data-cat="${c.id}" style="--d:${k + 3};${tintVars(c.id)}" aria-label="Open ${c.label}">
          <div class="card-art">${folderHTML(c, big)}</div>
          <div class="card-meta">
            <span class="card-title">${c.label}</span>
            <span class="card-count">${cardCount(c)}</span>
          </div>
        </button>`;
  }
  function renderBentoSkeleton() {
    $("#bento").classList.toggle("is-presets", S.view === "presets");
    if (S.view === "presets") {
      $("#bento").innerHTML = [...PRESETS, { id: "brands" }].map((st, k) => `
        <div class="card skel-card preset-card" style="--i:${k}" aria-hidden="true">
          <div class="pc-stage sk"></div>
          <div class="card-meta"><i class="sk sk-t"></i><i class="sk sk-s"></i></div>
        </div>`).join("");
      return;
    }
    $("#bento").innerHTML = CATS.map((c, k) => `
      <div class="card skel-card${c.id === "all" ? " card--all" : ""}" style="--i:${k}" aria-hidden="true">
        <div class="card-art"><div class="sk-folder sk"></div></div>
        <div class="card-meta"><i class="sk sk-t"></i><i class="sk sk-s"></i></div>
      </div>`).join("");
  }

  function refreshCounts() {
    $$(".card[data-cat]", $("#bento")).forEach((el) => { $(".card-count", el).textContent = cardCount(CAT[el.dataset.cat]); });
    if (isOpen()) renderChips();
  }

  // pointer-following specular highlight on folder fronts
  let glossRaf = 0, glossEv = null;
  $("#bento").addEventListener("pointermove", (e) => {
    glossEv = e;
    if (glossRaf) return;
    glossRaf = requestAnimationFrame(() => {
      glossRaf = 0;
      const card = glossEv.target.closest?.(".card");
      const front = card && $(".f-front", card);
      if (!front) return;
      const r = front.getBoundingClientRect();
      front.style.setProperty("--mx", `${((glossEv.clientX - r.left) / r.width) * 100}%`);
      front.style.setProperty("--my", `${((glossEv.clientY - r.top) / r.height) * 100 - 30}%`);
    });
  });
  // Moving between the two home levels: presets <-> folders of one preset
  function showHome(view, style) {
    if (style && style !== S.style) { S.style = style; savePrefs(); }
    if (GL.getStyle(S.style).brandOnly) { S.style = lastPreset; savePrefs(); }
    lastPreset = S.style;
    S.view = view;
    renderBento();
    syncHomeHash();
    const focus = view === "folders" ? $("#crumbBack") : $(`.preset-card[data-preset="${S.style}"]`);
    focus?.focus({ preventScroll: true });
    stage.scrollTo?.({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  }
  function syncHomeHash() {
    if (isOpen()) return;
    history.replaceState(null, "", S.view === "folders" ? `#${S.style}` : location.pathname + location.search);
  }
  // Swap the folder art to another preset in place, without replaying the entrance
  function repaintFolders() {
    if (S.view !== "folders") return;
    $("#bento").innerHTML = CATS.map((c, k) => cardHTML(c, k, false)).join("");
    $("#bento").setAttribute("aria-label", `${GL.getStyle(S.style).label} folders`);
  }
  $("#crumb").addEventListener("click", (e) => {
    if (e.target.closest("#crumbBack")) { showHome("presets"); return; }
    const b = e.target.closest(".seg button");
    if (b && b.dataset.v !== S.style) {
      S.style = lastPreset = b.dataset.v;
      savePrefs();
      syncControls();
      repaintFolders();
      syncHomeHash();
    }
  });
  $("#bento").addEventListener("click", (e) => {
    const brands = e.target.closest(".brand-card");
    if (brands) {
      // straight into the logos, as the brands draw them, in their own colours
      S.style = "original";
      S.color = "brand";
      savePrefs();
      openSheet("brands", { from: brands });
      return;
    }
    const preset = e.target.closest(".preset-card[data-preset]");
    if (preset) {
      preset.classList.add("launch");
      setTimeout(() => showHome("folders", preset.dataset.preset), reduceMotion.matches ? 0 : 160);
      return;
    }
    const card = e.target.closest(".card[data-cat]");
    if (!card) return;
    card.classList.add("launch");
    setTimeout(() => card.classList.remove("launch"), 700);
    setTimeout(() => openSheet(card.dataset.cat, { from: card }), 120);
  });

  /* ---------- Hero search (Spotlight) ---------- */
  const hs = $("#heroSearch"), spot = $("#spot");
  let spotItems = [], spotIdx = 0;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hl = (text, q) => {
    const w = q.trim().split(/\s+/)[0];
    const i = w ? text.toLowerCase().indexOf(w.toLowerCase()) : -1;
    return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + w.length)) + "</mark>" + esc(text.slice(i + w.length));
  };

  // Keep the input and its rotating placeholder in step, whoever changes the value
  function setQuery(v) {
    hs.value = v;
    $("#heroSearchWrap").classList.toggle("has-text", !!v);
  }

  const POPULAR = ["home", "chat", "wallet", "calendar"];
  const rowHTML = (k, img, name, meta) => `
    <button class="spot-row" data-k="${k}" role="option" tabindex="-1">
      <span class="thumb"><img src="${img}" alt=""></span>
      <span class="name">${name}</span>
      <span class="meta">${meta}</span>
      <span class="ret">↵</span>
    </button>`;

  // Empty field: popular picks + recents, so focusing search is never a dead end
  function renderSuggestions() {
    const pop = POPULAR.map((n) => BY[n]).filter(Boolean);
    const rec = S.recents.map((n) => BY[n]).filter((i) => i && !POPULAR.includes(i.name)).slice(0, 3);
    spotItems = [...pop.map((i) => ({ type: "icon", icon: i })), ...rec.map((i) => ({ type: "icon", icon: i }))];
    spotIdx = -1;
    let html = `<div class="spot-label">Popular</div>
      <div class="spot-tiles">${pop.map((i, k) => `
        <button class="spot-tile" data-k="${k}" role="option" tabindex="-1">
          <img src="${uri(i, { style: S.style, theme: ui(), accent: false })}" alt=""><span>${i.name}</span>
        </button>`).join("")}</div>`;
    if (rec.length) {
      html += `<div class="spot-label">Recent</div>` +
        rec.map((i, k) => rowHTML(pop.length + k, uri(i, { style: S.style, theme: "light", accent: false }), esc(title(i.name)), CAT[i.category].label)).join("");
    }
    html += `<div class="spot-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>esc</kbd> to close</span></div>`;
    return html;
  }

  function renderSpot() {
    const q = hs.value;
    let html;
    if (!q.trim()) {
      html = renderSuggestions();
    } else {
      const res = search(ICONS, q).slice(0, 6);
      const ql = q.trim().toLowerCase();
      const folders = CATS.filter((c) => c.id !== "recents" && c.label.toLowerCase().includes(ql)).slice(0, 3);
      spotItems = [...res.map((i) => ({ type: "icon", icon: i })), ...folders.map((c) => ({ type: "folder", cat: c }))];
      spotIdx = 0;
      html = "";
      if (res.length) {
        html += `<div class="spot-label">Icons</div>` +
          res.map((i, k) => rowHTML(k, uri(i, { style: S.style, theme: "light", accent: false }), hl(title(i.name), q), CAT[i.category].label)).join("");
      }
      if (folders.length) {
        html += `<div class="spot-label">Folders</div>` +
          folders.map((c, k) => rowHTML(res.length + k, catIconURI(c, "light"), hl(c.label, q), plural(iconsIn(c.id).length, "icon"))).join("");
      }
      if (!spotItems.length) html = `<div class="spot-empty">No icons match “${esc(q.trim())}”<small>Try a shorter word, like “cal” or “pay”.</small></div>`;
    }
    spot.innerHTML = html;
    spot.classList.add("open");
    hs.setAttribute("aria-expanded", "true");
    markSpot();
  }
  function markSpot() {
    $$("[data-k]", spot).forEach((r) => r.classList.toggle("active", +r.dataset.k === spotIdx));
    const a = $("[data-k].active", spot);
    if (a) showIn(spot, a);
  }
  function closeSpot() { spot.classList.remove("open"); hs.setAttribute("aria-expanded", "false"); }
  function chooseSpot(k = spotIdx) {
    const it = spotItems[k];
    const q = hs.value;
    if (!it && !q.trim()) return;
    closeSpot();
    setQuery("");
    hs.blur();
    if (!it) { openSheet("all", { q }); return; }
    if (it.type === "icon") openSheet(it.icon.category, { sel: it.icon.name });
    else openSheet(it.cat.id);
  }
  hs.addEventListener("input", () => { setQuery(hs.value); renderSpot(); });
  hs.addEventListener("focus", renderSpot);
  hs.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== hs) closeSpot(); }, 120));
  hs.addEventListener("keydown", (e) => {
    const n = spotItems.length;
    if (e.key === "ArrowDown") { e.preventDefault(); if (n) { spotIdx = Math.min(spotIdx + 1, n - 1); markSpot(); } }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (n) { spotIdx = Math.max(spotIdx - 1, 0); markSpot(); } }
    else if (e.key === "Enter") { e.preventDefault(); if (spotIdx >= 0 || hs.value.trim()) chooseSpot(Math.max(spotIdx, 0)); }
    else if (e.key === "Escape") { e.preventDefault(); if (hs.value) { setQuery(""); renderSpot(); } else { closeSpot(); hs.blur(); } }
  });
  spot.addEventListener("pointerdown", (e) => e.preventDefault());
  spot.addEventListener("click", (e) => { const r = e.target.closest("[data-k]"); r && chooseSpot(+r.dataset.k); });
  spot.addEventListener("pointermove", (e) => { const r = e.target.closest("[data-k]"); if (r && +r.dataset.k !== spotIdx) { spotIdx = +r.dataset.k; markSpot(); } });
  $("#kbdHint").textContent = isMac ? "⌘K" : "Ctrl K";

  /* ---------- Sheet ---------- */
  const sheet = $("#sheet"), grid = $("#grid"), insp = $("#inspector"), ss = $("#sheetSearch");
  const stage = $("#stage");
  const gridWrap = $("#gridWrap"), chips = $("#chips");
  const viewport = window.visualViewport;
  let lastFocus = null, sheetFocusTimer = 0, closeTimer = 0;
  let stopOpeningMorph = null, stopClosingMorph = null;
  const isOpen = () => sheet.classList.contains("open");

  if (viewport) {
    const fitSheet = () => {
      const root = document.documentElement;
      const constrained = viewport.scale !== 1 || viewport.offsetLeft || viewport.offsetTop ||
        viewport.height + 1 < root.clientHeight || viewport.width + 1 < root.clientWidth;
      const bounds = { width: viewport.width, height: viewport.height, left: viewport.offsetLeft, top: viewport.offsetTop };
      for (const [edge, value] of Object.entries(bounds)) {
        const prop = "--visible-" + edge;
        if (constrained) sheet.style.setProperty(prop, value + "px");
        else sheet.style.removeProperty(prop);
      }
    };
    viewport.addEventListener("resize", fitSheet);
    viewport.addEventListener("scroll", fitSheet);
    fitSheet();
  }

  function openSheet(cat, o = {}) {
    if (o.from && isOpen()) return;
    clearTimeout(closeTimer);
    clearTimeout(sheetFocusTimer);
    stopOpeningMorph?.();
    stopClosingMorph?.();
    sheet.style.transform = "";
    lastFocus = o.from || document.activeElement;
    S.cat = cat;
    S.q = o.q || "";
    ss.value = S.q;
    const list = currentList();
    S.sel = o.sel || (list[0] && list[0].name) || null;
    renderSheet(true);
    gridWrap.scrollTop = 0;
    insp.scrollTop = 0;
    sheet.classList.remove("closing");
    sheet.setAttribute("aria-hidden", "false");
    const fromCard = o.from && o.from.classList.contains("card") && isCompact() && !reduceMotion.matches ? o.from : null;
    const cardRect = fromCard && fromCard.getBoundingClientRect();
    stage.inert = true;
    document.body.classList.add("sheet-open");
    if (fromCard) morphOpen(fromCard, cardRect);
    else requestAnimationFrame(() => sheet.classList.add("open"));
    syncHash();
    sheetFocusTimer = setTimeout(() => {
      if (!isOpen() || sheet.contains(document.activeElement)) return;
      const focusTarget = sheet.clientWidth > 980 && S.q ? ss : sheet;
      focusTarget.focus({ preventScroll: true });
    }, fromCard ? 880 : 420);
  }

  function closeSheet() {
    if (!isOpen()) return;
    clearTimeout(sheetFocusTimer);
    clearTimeout(skelT);
    const back = lastFocus?.isConnected && lastFocus.matches(".card") && isCompact() && !reduceMotion.matches ? lastFocus : null;
    const from = back && (document.querySelector(".morph") || sheet).getBoundingClientRect();
    stopOpeningMorph?.();
    const returning = back && morphClose(back, from);
    if (!returning) sheet.style.transform = "";
    sheet.classList.add("closing");
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("sheet-open");
    insp.classList.remove("show");
    sheet.classList.remove("insp-open");
    stage.inert = false;
    history.replaceState(null, "", S.view === "folders" ? `#${S.style}` : location.pathname + location.search);
    if (!returning) closeTimer = setTimeout(() => sheet.classList.remove("closing"), 640);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  const currentList = () => search(iconsIn(S.cat), S.q);

  /* ---------- Morph: a folder card grows into the sheet (compact screens) ---------- */
  const isCompact = () => matchMedia("(max-width: 860px)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.32,.72,0,1)";
  const rectKF = (r, radius) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: radius });

  function buildMorph(card) {
    const el = document.createElement("div");
    el.className = "morph";
    el.setAttribute("style", tintVars(card.dataset.cat));
    el.innerHTML = `<div class="morph-art">${$(".card-art", card).innerHTML}</div>
      <div class="morph-skel">${"<i></i>".repeat(12)}</div>`;
    document.body.appendChild(el);
    return el;
  }

  function morphOpen(card, from) {
    const el = buildMorph(card);
    sheet.classList.add("morph-in", "open");
    const to = sheet.getBoundingClientRect();
    const art = $(".morph-art", el), skel = $(".morph-skel", el);
    el.animate([{ ...rectKF(from, "28px"), backgroundColor: tintOf(card.dataset.cat).c1 }, { ...rectKF(to, "24px"), backgroundColor: getComputedStyle(sheet).backgroundColor }],
      { duration: 640, easing: EASE, fill: "forwards" });
    art.animate([{ transform: "translate(-50%, -50%) scale(1)", top: "50%", opacity: 1 },
                 { transform: "translate(-50%, -50%) scale(.42)", top: "70px", opacity: 0 }],
      { duration: 560, easing: EASE, fill: "forwards" });
    skel.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
      { duration: 380, delay: 260, easing: EASE, fill: "forwards" });
    const reveal = setTimeout(() => sheet.classList.add("reveal"), 560);
    const done = setTimeout(() => stopOpeningMorph?.(), 900);
    stopOpeningMorph = () => {
      clearTimeout(reveal);
      clearTimeout(done);
      el.remove();
      sheet.classList.remove("morph-in", "reveal");
      stopOpeningMorph = null;
    };
  }

  function morphClose(card, from) {
    if (!from.width || !from.height) return false;
    const frame = stage.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    const scaleX = frame.width / stage.offsetWidth;
    const scaleY = frame.height / stage.offsetHeight;
    const to = {
      left: stage.offsetLeft + (box.left - frame.left) / scaleX,
      top: stage.offsetTop + (box.top - frame.top) / scaleY,
      width: box.width / scaleX,
      height: box.height / scaleY,
    };
    if (to.top + to.height <= 0 || to.top >= stage.offsetHeight) return false;

    // Size the cover once. Transform it toward the card while the real folder reappears underneath.
    const el = document.createElement("div");
    el.className = "morph-return";
    el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, rectKF(from, "24px"));
    el.style.backgroundColor = getComputedStyle(sheet).backgroundColor;
    document.body.appendChild(el);
    sheet.classList.add("morph-out");
    const animation = el.animate([
      { transform: "translate3d(0, 0, 0) scale(1)" },
      { transform: `translate3d(${to.left - from.left}px, ${to.top - from.top}px, 0) scale(${to.width / from.width}, ${to.height / from.height})` },
    ], { duration: 360, easing: EASE, fill: "forwards" });
    el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.28 }, { opacity: 0 }],
      { duration: 360, fill: "forwards" });
    stopClosingMorph = () => {
      animation.onfinish = null;
      el.remove();
      sheet.style.transform = "";
      sheet.classList.remove("morph-out", "closing");
      stopClosingMorph = null;
    };
    animation.onfinish = stopClosingMorph;
    return true;
  }

  /* ---------- Mobile dock ---------- */
  const styleButtons = (attribute, list = pickerStyles()) => list.map(({ id, label }) =>
    `<button ${attribute}="${id}">${label}</button>`).join("");
  const styleSegment = (list) => `<span class="thumb"></span>${styleButtons("data-v", list)}`;
  // Leaving the Brands folder while on Original returns to the last real preset
  let lastPreset = GL.getStyle(S.style).brandOnly ? "glass" : S.style;
  function fixStyle() {
    if (!GL.getStyle(S.style).brandOnly) { lastPreset = S.style; return; }
    if (S.cat !== "brands") { S.style = lastPreset; savePrefs(); }
  }

  function syncDock() {
    const ds = $("[data-dock-style]");
    if (ds) {
      ds.innerHTML = `<img src="${uri(BY.home || ICONS[0], { style: S.style, theme: ui(), accent: false })}" alt=""><span>${GL.getStyle(S.style).label}</span>`;
      ds.setAttribute("aria-label", `Preset: ${GL.getStyle(S.style).label}. Tap for the next one`);
    }
    $$('[data-dock="recents"], [data-dock="favorites"]').forEach((b) => b.setAttribute("aria-pressed", b.dataset.dock === S.cat));
    const cv = $('[data-dock="canvas"]');
    if (cv) cv.innerHTML = glyph(S.canvas === "dark" ? "moon" : "sun");
  }
  $("#dock").addEventListener("click", (e) => {
    const st = e.target.closest("[data-dock-style]");
    if (st) {
      const list = pickerStyles();
      const next = list[(list.findIndex(({ id }) => id === S.style) + 1) % list.length];
      setPref("style", next.id);
      syncDock();
      toast(`${next.label} preset`);
      return;
    }
    const b = e.target.closest("[data-dock]");
    if (!b) return;
    if (b.dataset.dock === "canvas") { setPref("canvas", S.canvas === "dark" ? "light" : "dark"); syncDock(); return; }
    S.cat = S.cat === b.dataset.dock ? "all" : b.dataset.dock;
    const list = currentList();
    if (!list.some((i) => i.name === S.sel)) S.sel = list[0]?.name || null;
    renderSheet(true);
    syncHash();
  });


  function renderSheet(animate) {
    fixStyle();
    $(".sh-tools .seg[data-key=style]").innerHTML = styleSegment();
    const c = CAT[S.cat];
    $("#sheetTitle").textContent = c.label;
    $("#sheetIcon").src = catIconURI(c);
    ss.placeholder = S.cat === "all" ? "Search all icons" : `Search in ${c.label}`;
    $(".field", sheet).classList.toggle("has-text", !!ss.value);
    renderChips();
    clearTimeout(skelT);
    if (animate && !reduceMotion.matches) {
      renderSkeleton(currentList().length);
      skelT = setTimeout(() => { renderGrid(true); renderInspector(); }, 340);
    } else {
      renderGrid(animate);
      renderInspector();
    }
    syncControls();
  }

  let skelT = 0;
  function renderSkeleton(n) {
    const count = Math.max(4, Math.min(n || 8, 12));
    grid.dataset.canvas = S.canvas;
    grid.classList.remove("static");
    grid.innerHTML = Array.from({ length: count }, (_, k) =>
      `<div class="tile skel" style="--i:${k}" aria-hidden="true"><i class="sk sk-ic"></i><i class="sk sk-tx"></i></div>`).join("");
    $("#empty").hidden = true;
    insp.innerHTML = `
      <div class="sk-pv sk"></div>
      <div class="sk-strip sk"></div>
      <div class="sk-line sk" style="width:46%;height:22px"></div>
      <div class="sk-line sk" style="width:70%"></div>
      <div class="sk-tags"><i class="sk"></i><i class="sk"></i><i class="sk"></i></div>
      <div class="sk-block sk"></div>
      <div class="sk-block sk" style="height:150px"></div>`;
  }

  function renderChips() {
    chips.innerHTML = CATS.map((c) => {
      const n = iconsIn(c.id).length;
      return `<button class="chip" data-cat="${c.id}" aria-current="${c.id === S.cat}">
        <img src="${catIconURI(c)}" alt=""><span>${c.label}</span><span class="n">${n}</span></button>`;
    }).join("");
    if (isOpen()) showIn(chips, $('[aria-current="true"]', chips), "left");
  }
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b || b.dataset.cat === S.cat) return;
    S.cat = b.dataset.cat;
    const list = currentList();
    if (!list.some((i) => i.name === S.sel)) S.sel = list[0]?.name || null;
    renderSheet(true);
    syncHash();
    gridWrap.scrollTop = 0;
  });

  function renderGrid(animate = true) {
    const list = currentList();
    const c = CAT[S.cat];
    $("#sheetSub").textContent = `${plural(iconsIn(S.cat).length, S.cat === "brands" ? "logo" : "icon")} · ${c.blurb}`;
    $("#gridCount").textContent = S.q ? `${plural(list.length, "result")} for “${S.q.trim()}”` : `Showing ${plural(list.length, "icon")}`;
    grid.dataset.canvas = S.canvas;
    grid.style.setProperty("--isz", S.isz + "px");
    grid.classList.toggle("static", !animate);
    grid.innerHTML = list.map((i, k) => `
      <div class="tile${S.favs.includes(i.name) ? " is-fav" : ""}" role="option" tabindex="${i.name === S.sel ? 0 : -1}"
           data-name="${i.name}" aria-selected="${i.name === S.sel}"${k < 24 ? ` style="--i:${k}"` : ""} aria-label="${title(i.name)}">
        <span class="tile-fav" data-ui="heartFill"></span>
        <img src="${uri(i)}" alt="" loading="lazy" decoding="async">
        <span class="tile-name">${i.name}</span>
        <span class="tile-acts">
          <span data-act="copy-svg" title="Copy SVG" data-ui="copy"></span>
          <span data-act="copy-png" title="Copy PNG" data-ui="image"></span>
          <span data-act="dl-png" title="Download PNG" data-ui="download"></span>
        </span>
      </div>`).join("");
    fillGlyphs(grid);
    renderEmpty(list);
  }

  function renderEmpty(list) {
    const empty = $("#empty");
    if (list.length) { empty.hidden = true; return; }
    empty.hidden = false;
    const fav = S.cat === "favorites" && !S.q, rec = S.cat === "recents" && !S.q;
    const ic = BY[fav ? "heart" : rec ? "documents" : "search"];
    empty.innerHTML = `<img src="${uri(ic, { style: "glass", theme: ui(), accent: false })}" alt="">
      <h3>${fav ? "No favorites yet" : rec ? "Nothing here yet" : "No matches"}</h3>
      <p>${fav ? "Tap the heart on any icon to keep it here." : rec ? "Icons you copy or download show up here." : `Nothing in ${CAT[S.cat].label} matches “${esc(S.q.trim())}”. Try another word or search All icons.`}</p>`;
  }

  function refreshImages() {
    $$(".tile[data-name]", grid).forEach((t) => {
      const img = $("img", t);
      const wasLoaded = img.complete && img.naturalWidth > 0;
      img.src = uri(BY[t.dataset.name]);
      if (wasLoaded && !reduceMotion.matches) {
        img.animate?.([{ opacity: 0.2, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.34,1.4,.64,1)" });
      }
    });
    grid.dataset.canvas = S.canvas;
  }

  /* ---------- Inspector ---------- */
  const KEYLINE = `<svg class="keyline" viewBox="0 0 128 128" aria-hidden="true">
      <rect class="soft" x="0" y="0" width="128" height="128"/>
      <path class="soft" d="M64 0V128M0 64H128M0 0L128 128M128 0L0 128"/>
      <circle class="soft" cx="64" cy="64" r="50"/>
      <circle class="soft" cx="64" cy="64" r="26"/>
      <rect class="safe" x="12" y="12" width="104" height="104" rx="2"/>
      <rect class="soft" x="14" y="14" width="100" height="100" rx="22"/>
    </svg>`;

  const SIZE_PRESETS = [64, 256, 512, 1024, 4096];
  const sizeLabel = (n) => (n >= 1024 && n % 1024 === 0 ? `${n / 1024}K` : String(n));

  // Syntax tint for code blocks: attributes, then tags, then strings
  const highlight = (code) => esc(code)
    .replace(/(\s)([\w:-]+)=/g, "$1<span class='a'>$2</span>=")
    .replace(/(&lt;\/?)([\w.-]+)/g, "$1<span class='t'>$2</span>")
    .replace(/(&quot;[^&]*?&quot;)/g, "<span class='s'>$1</span>");

  function reactSnippet(icon) {
    const { react } = GL.getStyle(S.style);
    return react ? react(icon) : `<img src="/icons/${fileStem(icon)}.svg" width={48} height={48} alt="${title(icon.name)}" />`;
  }

  function snippets(icon) {
    const stem = fileStem(icon), t = title(icon.name);
    return [
      { id: "html", label: "HTML", code: `<img src="icons/${stem}.svg" width="48" height="48" alt="${t}">` },
      { id: "react", label: GL.getStyle(S.style).react ? "React component" : "React", code: reactSnippet(icon) },
      { id: "css", label: "CSS", code: `.icon-${icon.name} {\n  width: 48px;\n  height: 48px;\n  background: url("icons/${stem}.svg") center / contain no-repeat;\n}` },
      { id: "svg", label: "SVG", code: framed(icon) },
      { id: "json", label: "JSON spec", code: GL.spec(icon) },
    ];
  }

  const isCustomColour = () => S.color.startsWith("#") && !COLOURS.some((c) => c.id === S.color);

  function previewBg() {
    const b = BD[S.backdrop];
    return b.css === "checker" ? "" : `background-color:${b.css};`;
  }

  function renderInspector(animatePreview = true, keepScroll = false) {
    const top = insp.scrollTop;
    const icon = BY[S.sel];
    if (!icon) {
      insp.innerHTML = `<div class="empty" style="padding-top:120px"><h3>Select an icon</h3><p>Its details and exports appear here.</p></div>`;
      return;
    }
    const fav = S.favs.includes(icon.name);
    const style = GL.getStyle(S.style);
    const ext = S.fmt.toUpperCase();
    const custom = !SIZE_PRESETS.includes(S.png);
    const tab = S.tab === "code"
      ? `<div class="codes">${snippets(icon).map((s) => `
          <div class="code bz"><div class="bz-in">
            <div class="code-h"><span>${s.label}</span><button class="code-copy" data-copy="${s.id}"><span data-ui="copy"></span>Copy</button></div>
            <pre class="${s.id === "svg" ? "wrap" : ""}"><code>${highlight(s.code)}</code></pre>
          </div></div>`).join("")}</div>`
      : `
      <div class="group">
        <div class="g-label">Appearance</div>
        <div class="panel bz"><div class="bz-in">
          <div class="row stack"><span>Preset</span>
            <div class="seg seg-fill" data-key="style" aria-label="Preset" role="radiogroup">${styleSegment()}</div></div>
        </div></div>
      </div>

      <div class="group">
        <div class="g-label">Colour<span class="col-right"><span class="col-label">${colourLabel()}</span>
          <button class="shuffle-btn" data-act="shuffle" title="Shuffle colour (C)"><span data-ui="shuffle"></span>Shuffle</button></span></div>
        <div class="colours">${COLOURS.filter((c) => c.id !== "brand" || icon.brand).map((c) => `
          <button class="cw${c.id === "none" ? " mono" : ""}${c.id === "accent" ? " acc" : ""}${c.id === "brand" ? " brand" : ""}" data-color="${c.id}" aria-pressed="${S.color === c.id}" title="${c.id === "none" ? nativeLabel() : c.label}" aria-label="${c.id === "none" ? nativeLabel() : c.label}"
            ${c.id.startsWith("#") ? `style="--cw:${c.id}"` : c.id === "brand" ? `style="--cw:${icon.brand.hex}"` : ""}></button>`).join("")}
          <label class="cw custom" title="Custom colour" aria-pressed="${isCustomColour()}" style="${isCustomColour() ? `--cw:${S.color}` : ""}">
            <input type="color" value="${S.color.startsWith("#") ? S.color : "#3d63ff"}" data-color-input aria-label="Custom colour">
          </label>
        </div>
      </div>

      <div class="group">
        <div class="g-label">Backdrop<span>${BD[S.backdrop].label}</span></div>
        <div class="swatches">${BACKDROPS.map((b) => `
          <button class="sw${b.css === "checker" ? " checker" : ""}" data-bd="${b.id}" aria-pressed="${S.backdrop === b.id}" title="${b.label}" aria-label="${b.label} backdrop"
            style="${b.css === "checker" ? "" : `--sw:${b.css}`}"></button>`).join("")}
        </div>
      </div>

      <div class="group">
        <div class="g-label">Frame</div>
        <div class="panel bz"><div class="bz-in">
          <div class="row"><span>Container</span>
            <div class="seg" data-key="frame"><span class="thumb"></span><button data-v="none">None</button><button data-v="squircle">Squircle</button><button data-v="circle">Circle</button></div></div>
          <div class="row"><span>Padding</span>
            <span class="range-wrap"><input type="range" min="0" max="30" step="1" value="${S.pad}" data-range="pad" aria-label="Padding" style="--p:${(S.pad / 30) * 100}%"><output class="val pad-val">${S.pad}%</output></span></div>
        </div></div>
      </div>

      <div class="group">
        <div class="g-label">Export</div>
        <div class="panel bz"><div class="bz-in">
          <div class="row stack"><span>Size</span>
            <div class="size-pick">
              <div class="seg" data-key="png"><span class="thumb"${custom ? ' style="opacity:0"' : ""}></span>${SIZE_PRESETS.map((n) => `<button data-v="${n}">${sizeLabel(n)}</button>`).join("")}</div>
              <label class="num${custom ? " on" : ""}"><input type="number" min="16" max="4096" step="1" value="${S.png}" data-num="png" aria-label="Custom size"><span>px</span></label>
            </div></div>
          <div class="row"><span>Format</span>
            <div class="seg" data-key="fmt"><span class="thumb"></span><button data-v="png">PNG</button><button data-v="webp">WebP</button></div></div>
        </div></div>
      </div>

      <div class="actions">
        <button class="btn" data-act="copy-svg"><span data-ui="copy"></span>Copy SVG</button>
        <button class="btn" data-act="copy-png"><span data-ui="image"></span>Copy PNG</button>
        <button class="btn" data-act="dl-svg"><span data-ui="download"></span>SVG</button>
        <button class="btn primary" data-act="dl-png"><span data-ui="download"></span><span class="dl-label">${ext} · ${sizeLabel(S.png)}</span></button>
        <button class="btn wide" data-act="dl-scale" title="Zip of @1x, @2x and @3x ${ext} files"><span data-ui="archive"></span>@1x · @2x · @3x set<em class="scale-base">${sizeLabel(Math.min(S.png, 1024))} base</em></button>
      </div>`;

    insp.innerHTML = `
      <button class="icon-btn insp-close" data-act="insp-close" aria-label="Close details" data-ui="close"></button>
      <div class="pv bz${S.grid ? " show-grid" : ""}" data-canvas="${S.canvas}">
        <div class="bz-in pv-in${BD[S.backdrop].css === "checker" ? " checker" : ""}" style="${previewBg()}">
          <div class="pv-box"><img src="${dataURI(framed(icon))}" alt="${title(icon.name)} icon" ${animatePreview ? "" : 'style="animation:none"'}>${KEYLINE}</div>
          <div class="pv-tools">
            <button data-act="grid" aria-pressed="${S.grid}" title="Show keylines (G)"><span data-ui="grid"></span>Keylines</button>
            <button class="fav-btn" data-act="fav" aria-pressed="${fav}" title="Favorite (F)" aria-label="Favorite" data-ui="${fav ? "heartFill" : "heart"}"></button>
          </div>
          <div class="pv-file">${fileStem(icon)}.svg</div>
        </div>
      </div>

      <div class="sizes" title="Optical sizes">
        ${[16, 24, 32, 48, 64].map((s) => `<div class="${s < style.previewMin ? "warn" : ""}">
          <img src="${uri(icon)}" width="${s}" height="${s}" alt=""><span>${s}</span></div>`).join("")}
      </div>

      <div class="insp-head">
        <h3>${title(icon.name)}</h3>
        <div class="insp-meta">${CAT[icon.category].label}<i></i>128 × 128 grid<i></i>${style.label}</div>
        <div class="tags">${(icon.tags || []).map((t) => `<button data-tag="${t}">${t}</button>`).join("")}</div>
      </div>

      <div class="seg tabs" data-key="tab"><span class="thumb"></span><button data-v="customize">Customize</button><button data-v="code">Code</button></div>

      ${tab}

      <p class="hint">${esc(style.hint)}</p>
      <div class="keys"><span><kbd>↵</kbd>Copy SVG</span><span><kbd>⇧↵</kbd>Copy PNG</span><span><kbd>F</kbd>Favorite</span><span><kbd>S</kbd>Style</span><span><kbd>G</kbd>Keylines</span><span><kbd>C</kbd>Shuffle colour</span></div>`;
    fillGlyphs(insp);
    syncControls();
    if (keepScroll) insp.scrollTop = top;
  }

  function syncControls() {
    $$(".seg").forEach((seg) => {
      const key = seg.dataset.key;
      const btns = $$("button", seg);
      const idx = btns.findIndex((b) => b.dataset.v === String(S[key]));
      seg.style.setProperty("--n", btns.length);
      seg.style.setProperty("--i", Math.max(0, idx));
      btns.forEach((b, k) => { b.setAttribute("aria-checked", k === idx); b.setAttribute("role", "radio"); });
    });
    const cb = $("#canvasBtn");
    cb.innerHTML = glyph(S.canvas === "dark" ? "moon" : "sun");
    cb.title = `Backdrop: ${BD[S.backdrop].label} (click to switch light / dark)`;
    $("#accentBtn").setAttribute("aria-pressed", S.color !== "none");
    $("#accentBtn").style.setProperty("--dot", S.color === "none" ? "transparent" : S.color === "accent" ? "#0a32f5"
      : S.color === "brand" ? (BY[S.sel]?.brand?.hex || "transparent") : S.color);
    syncDock();
    const r = $("#sizeRange");
    r.value = S.isz;
    r.style.setProperty("--p", ((S.isz - r.min) / (r.max - r.min)) * 100 + "%");
  }

  function setPref(key, v) {
    if (key === "canvas") { key = "backdrop"; v = v === "dark" ? "graphite" : "white"; }
    if (key === "png") v = Math.max(16, Math.min(4096, Math.round(+v) || 1024));
    if (S[key] === v) return;
    S[key] = v;
    if (key === "backdrop") {
      const th = BD[v].theme, changed = th !== S.canvas;
      S.canvas = th;
      savePrefs();
      if (changed) refreshImages();
      renderInspector(changed, true);
      return;
    }
    if (key === "frame" && v !== "none" && !S.pad) S.pad = 12;
    savePrefs();
    if (key === "png" || key === "fmt") { updateExportUI(); return; }
    if (key === "frame" || key === "tab") { renderInspector(false, key !== "tab"); return; }
    if (key === "style") {
      if (!GL.getStyle(v).brandOnly) lastPreset = v;
      $("#sheetIcon").src = catIconURI(CAT[S.cat]);
      renderChips();
      repaintFolders();
      renderCrumb();
      syncHash();
    }
    refreshImages();
    renderInspector(true, true);
  }

  // Size / format change only touches labels, never rebuilds the panel
  function updateExportUI() {
    const ext = S.fmt.toUpperCase(), custom = !SIZE_PRESETS.includes(S.png);
    const dl = $(".dl-label", insp); if (dl) dl.textContent = `${ext} · ${sizeLabel(S.png)}`;
    const sb = $(".scale-base", insp); if (sb) sb.textContent = `${sizeLabel(Math.min(S.png, 1024))} base`;
    const num = $('[data-num="png"]', insp);
    if (num) { if (document.activeElement !== num) num.value = S.png; num.parentElement.classList.toggle("on", custom); }
    const th = $('.seg[data-key="png"] .thumb', insp); if (th) th.style.opacity = custom ? 0 : "";
    syncControls();
  }

  // rAF-batched preview refresh for sliders and the colour well
  let pvRaf = 0;
  function schedulePreview() {
    if (pvRaf) return;
    pvRaf = requestAnimationFrame(() => {
      pvRaf = 0;
      const img = $(".pv-box img", insp);
      if (img && BY[S.sel]) { img.style.animation = "none"; img.src = dataURI(framed(BY[S.sel])); }
    });
  }

  sheet.addEventListener("click", (e) => {
    const segBtn = e.target.closest(".seg button");
    if (segBtn) { setPref(segBtn.closest(".seg").dataset.key, segBtn.dataset.v); return; }
  });
  // live controls inside the inspector
  insp.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.range === "pad") {
      S.pad = +t.value;
      t.style.setProperty("--p", (S.pad / 30) * 100 + "%");
      $(".pad-val", insp).textContent = S.pad + "%";
      schedulePreview();
    }
    if (t.matches("[data-color-input]")) {
      // live preview while dragging; the grid updates once on release
      S.color = t.value;
      const well = t.closest(".custom");
      well.style.setProperty("--cw", t.value);
      $$(".cw", insp).forEach((b) => b.setAttribute("aria-pressed", b === well));
      $(".col-label", insp).textContent = t.value.toUpperCase();
      schedulePreview();
    }
  });
  insp.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.range === "pad") savePrefs();
    if (t.matches("[data-color-input]")) { savePrefs(); refreshImages(); renderInspector(false, true); }
    if (t.dataset.num === "png") setPref("png", t.value);
  });
  insp.addEventListener("keydown", (e) => {
    if (e.target.dataset?.num === "png" && e.key === "Enter") { e.preventDefault(); e.stopPropagation(); setPref("png", e.target.value); }
  });
  $("#canvasBtn").addEventListener("click", () => setPref("canvas", S.canvas === "dark" ? "light" : "dark"));
  // click: shuffle a new colour · shift/alt-click: back to mono
  $("#accentBtn").addEventListener("click", (e) => {
    if (e.shiftKey || e.altKey) { setPref("color", "none"); toast("Colour reset to mono"); return; }
    shuffleColour(e.currentTarget);
  });
  $("#closeBtn").addEventListener("click", closeSheet);
  $("#scrim").addEventListener("click", closeSheet);
  $("#zipBtn").addEventListener("click", downloadZip);
  let szRaf = 0;
  $("#sizeRange").addEventListener("input", (e) => {
    S.isz = +e.target.value;
    if (szRaf) return;
    szRaf = requestAnimationFrame(() => {
      szRaf = 0;
      grid.style.setProperty("--isz", S.isz + "px");
      const r = $("#sizeRange");
      r.style.setProperty("--p", ((S.isz - r.min) / (r.max - r.min)) * 100 + "%");
    });
  });
  $("#sizeRange").addEventListener("change", savePrefs);

  ss.addEventListener("input", () => {
    S.q = ss.value;
    $(".field", sheet).classList.toggle("has-text", !!S.q);
    const list = currentList();
    if (!list.some((i) => i.name === S.sel)) { S.sel = list[0]?.name || null; renderInspector(); }
    renderGrid(false);
  });
  ss.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && ss.value) { e.stopPropagation(); clearSheetSearch(); }
    if (e.key === "ArrowDown" || e.key === "Enter") { e.preventDefault(); focusSel(); }
  });
  function clearSheetSearch() { ss.value = ""; ss.dispatchEvent(new Event("input")); }
  $("#sheetClear").addEventListener("click", (e) => { e.preventDefault(); clearSheetSearch(); ss.focus({ preventScroll: true }); });

  function select(name, { focus = false, show = false } = {}) {
    if (!BY[name]) return;
    const changed = S.sel !== name;
    S.sel = name;
    $$(".tile", grid).forEach((t) => {
      const on = t.dataset.name === name;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) {
        t.focus({ preventScroll: true });
        showIn(gridWrap, t);
      }
    });
    if (changed) { renderInspector(true); syncHash(); }
    if (show) { insp.classList.add("show"); sheet.classList.add("insp-open"); }
  }
  const focusSel = () => { const t = $(`.tile[data-name="${S.sel}"]`, grid) || $(".tile", grid); t && select(t.dataset.name, { focus: true }); };

  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t) return;
    const act = e.target.closest("[data-act]");
    select(t.dataset.name, { show: !act });
    if (act) run(act.dataset.act, BY[t.dataset.name]);
  });
  grid.addEventListener("dblclick", (e) => { const t = e.target.closest(".tile"); t && run("copy-svg", BY[t.dataset.name]); });

  insp.addEventListener("click", (e) => {
    const tag = e.target.closest("[data-tag]");
    if (tag) { S.cat = "all"; ss.value = tag.dataset.tag; S.q = tag.dataset.tag; renderSheet(true); return; }
    const cw = e.target.closest("[data-color]");
    if (cw) { setPref("color", cw.dataset.color); return; }
    const bd = e.target.closest("[data-bd]");
    if (bd) { setPref("backdrop", bd.dataset.bd); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp && BY[S.sel]) {
      const sn = snippets(BY[S.sel]).find((x) => x.id === cp.dataset.copy);
      copyText(sn.code).then(() => { toast(`${sn.label} copied`); cp.classList.remove("done"); void cp.offsetWidth; cp.classList.add("done"); },
        () => toast("Couldn't copy", null, true));
      return;
    }
    const a = e.target.closest("[data-act]");
    if (a) run(a.dataset.act, BY[S.sel], a);
  });

  /* ---------- Actions ---------- */
  async function run(act, icon, btn) {
    if (!icon && !["grid", "accent", "shuffle", "insp-close"].includes(act)) return;
    try {
      switch (act) {
        case "copy-svg": await copyText(framed(icon)); toast("SVG copied", icon); touch(icon); break;
        case "copy-png": await copyPNG(icon); toast(`PNG copied · ${S.png}px`, icon); touch(icon); break;
        case "dl-svg": download(new Blob([framed(icon)], { type: "image/svg+xml" }), fileStem(icon) + ".svg"); toast("SVG downloaded", icon); touch(icon); break;
        case "dl-png": {
          const type = S.fmt === "webp" ? "image/webp" : "image/png";
          download(await pngBlob(icon, S.png, {}, type), `${fileStem(icon)}-${S.png}.${S.fmt}`);
          toast(`${S.fmt.toUpperCase()} downloaded · ${S.png}px`, icon); touch(icon); break;
        }
        case "dl-scale": {
          const base = Math.min(S.png, 1024), type = S.fmt === "webp" ? "image/webp" : "image/png", files = [];
          for (const k of [1, 2, 3]) {
            const b = await pngBlob(icon, base * k, {}, type);
            files.push({ name: `${fileStem(icon)}@${k}x.${S.fmt}`, data: new Uint8Array(await b.arrayBuffer()) });
          }
          download(zip(files), `${fileStem(icon)}-${base}-set.zip`);
          toast(`@1x @2x @3x set · ${base}px base`, icon); touch(icon); break;
        }
        case "copy-jsx": await copyText(reactSnippet(icon)); toast(GL.getStyle(S.style).react ? "React component copied" : "JSX snippet copied"); touch(icon); break;
        case "copy-json": await copyText(GL.spec(icon)); toast("JSON spec copied"); break;
        case "copy-uri": await copyText(dataURI(framed(icon))); toast("Data URI copied"); touch(icon); break;
        case "fav": toggleFav(icon); return;
        case "grid": S.grid = !S.grid; $(".pv", insp)?.classList.toggle("show-grid", S.grid); $('[data-act="grid"]', insp)?.setAttribute("aria-pressed", S.grid); return;
        case "accent": shuffleColour($("#accentBtn")); return;
        case "shuffle": shuffleColour($("#accentBtn")); return;
        case "insp-close": insp.classList.remove("show"); sheet.classList.remove("insp-open"); return;
      }
      if (btn) { btn.classList.remove("done"); void btn.offsetWidth; btn.classList.add("done"); }
    } catch (err) {
      console.error(err);
      toast("Couldn't do that in this browser", null, true);
    }
  }

  function toggleFav(icon) {
    const i = S.favs.indexOf(icon.name);
    if (i >= 0) S.favs.splice(i, 1); else S.favs.unshift(icon.name);
    store.set("favs", S.favs);
    const on = i < 0;
    $(`.tile[data-name="${icon.name}"]`, grid)?.classList.toggle("is-fav", on);
    const fb = $(".fav-btn", insp);
    if (fb) { fb.setAttribute("aria-pressed", on); fb.innerHTML = glyph(on ? "heartFill" : "heart"); fb.classList.remove("pop"); void fb.offsetWidth; fb.classList.add("pop"); }
    toast(on ? "Added to Favorites" : "Removed from Favorites", icon);
    if (S.cat === "favorites") { renderGrid(false); if (!on) { S.sel = currentList()[0]?.name || null; renderInspector(); } }
    refreshCounts();
    refreshFolder("favorites");
  }

  function touch(icon) {
    S.recents = [icon.name, ...S.recents.filter((n) => n !== icon.name)].slice(0, 24);
    store.set("recents", S.recents);
    S.recentsAt = Date.now();
    store.set("recentsAt", S.recentsAt);
    refreshCounts();
    refreshFolder("recents");
  }
  function refreshFolder(id) {
    const card = $(`.card[data-cat="${id}"] .card-art`);
    if (card) card.innerHTML = folderHTML(CAT[id], false);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return; }
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }

  async function pngBlob(icon, size, o = {}, type = "image/png") {
    const img = new Image();
    img.src = dataURI(o.raw ? svgText(icon, { ...o, size }) : framed(icon, size, o));
    await img.decode();
    const c = document.createElement("canvas");
    c.width = c.height = size;
    c.getContext("2d").drawImage(img, 0, 0, size, size);
    return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("png"))), type));
  }

  async function copyPNG(icon) {
    if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") throw new Error("no clipboard image support");
    try {
      // Promise form keeps Safari's user-gesture requirement happy
      await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob(icon, S.png) })]);
    } catch {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": await pngBlob(icon, S.png) })]);
    }
  }

  function download(blob, name) {
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /* ---------- ZIP (store-only, no dependency) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (u8) => { let c = 0xffffffff; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], central = [];
    let offset = 0;
    for (const f of files) {
      const name = enc.encode(f.name), data = f.data, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
      h.setUint16(8, 0, true); h.setUint16(10, 0, true); h.setUint16(12, 0x21, true);
      h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(h, name, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true);
      c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
      central.push(c, name);
      offset += 30 + name.length + data.length;
    }
    const cdSize = central.reduce((s, p) => s + p.byteLength, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end], { type: "application/zip" });
  }

  let zipping = false;
  async function downloadZip() {
    const list = currentList();
    if (!list.length || zipping) { if (!list.length) toast("Nothing to download here", null, true); return; }
    zipping = true;
    const enc = new TextEncoder(), files = [];
    try {
      for (let k = 0; k < list.length; k++) {
        const icon = list[k];
        toast(`Packing ${k + 1} of ${list.length}…`, icon, false, true);
        const style = S.style;
        for (const theme of ["light", "dark"]) {
          files.push({ name: `svg/${theme}/${icon.name}.svg`, data: enc.encode(GL.render(icon, { style, theme })) });
        }
        const b = await pngBlob(icon, 512, { style, theme: "light", accent: false, raw: true });
        files.push({ name: `png/${icon.name}-512.png`, data: new Uint8Array(await b.arrayBuffer()) });
      }
      const specs = list.map((i) => { const { category, tags, ...r } = i; return r; });
      files.push({ name: "icons.json", data: enc.encode(JSON.stringify(specs, null, 2)) });
      download(zip(files), `glossline-${S.style}-${S.cat}${S.q ? "-" + S.q.trim().replace(/\s+/g, "-") : ""}.zip`);
      toast(`${plural(list.length, "icon")} zipped · ${GL.getStyle(S.style).label}`);
    } catch (err) {
      console.error(err);
      toast("Couldn't build the zip", null, true);
    } finally { zipping = false; }
  }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg, icon, isErr, sticky) {
    const el = $("#toast");
    el.innerHTML = `${icon ? `<img src="${uri(icon, { theme: "dark" })}" alt="">` : `<span class="t-ic">${glyph(isErr ? "close" : "check")}</span>`}<span>${esc(msg)}</span>`;
    el.classList.add("show");
    clearTimeout(toastT);
    if (!sticky) toastT = setTimeout(() => el.classList.remove("show"), 1900);
  }

  /* ---------- Drag the sheet down to dismiss ---------- */
  (() => {
    let y0 = 0, t0 = 0, dy = 0, dragging = false;
    const start = (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest("button, input, label, .seg")) return;
      dragging = true; y0 = e.clientY; t0 = performance.now(); dy = 0;
      sheet.classList.add("dragging");
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!dragging || !e.isPrimary) return;
      const d = e.clientY - y0;
      dy = d > 0 ? d : d / 6;
      sheet.style.transform = `translateY(${dy}px)`;
      const p = Math.max(0, Math.min(1, dy / 400));
      $("#scrim").style.opacity = 1 - p;
    };
    const end = (e) => {
      if (!dragging || !e.isPrimary) return;
      dragging = false;
      sheet.classList.remove("dragging");
      $("#scrim").style.opacity = "";
      const v = dy / (performance.now() - t0);
      if (e.type === "pointerup" && (dy > 140 || (v > 0.6 && dy > 30))) closeSheet();
      else sheet.style.transform = "";
    };
    for (const el of [$("#grabber"), $("#sheetHead")]) {
      el.addEventListener("pointerdown", start);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
    }
  })();

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    const mod = e.metaKey || e.ctrlKey;
    const typing = !!e.target.matches?.("input, textarea");
    if (mod && !e.altKey && ["+", "=", "-"].includes(e.key)) {
      e.preventDefault();
      return;
    }
    if (mod && e.key.toLowerCase() === "k") {
      e.preventDefault();
      (isOpen() ? ss : hs).focus({ preventScroll: true });
      (isOpen() ? ss : hs).select();
      return;
    }
    if (!typing && e.key === "/") { e.preventDefault(); (isOpen() ? ss : hs).focus({ preventScroll: true }); return; }
    if (e.key === "Escape") {
      if (isOpen()) {
        if (insp.classList.contains("show")) { insp.classList.remove("show"); sheet.classList.remove("insp-open"); }
        else closeSheet();
      } else if (S.view === "folders" && !typing && !$("#aboutPop").classList.contains("open")) showHome("presets");
      return;
    }
    if (!isOpen() || typing || mod || e.altKey) return;

    const list = currentList();
    const idx = list.findIndex((i) => i.name === S.sel);
    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length || 1;
    const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (move !== undefined && list.length) {
      e.preventDefault();
      const n = Math.max(0, Math.min(list.length - 1, (idx < 0 ? 0 : idx + move)));
      select(list[n].name, { focus: true });
      return;
    }
    const icon = BY[S.sel];
    if (!icon) return;
    const k = e.key.toLowerCase();
    if (e.key === "Enter") { e.preventDefault(); run(e.shiftKey ? "copy-png" : "copy-svg", icon); }
    else if (k === "f") run("fav", icon);
    else if (k === "s") {
      const list = pickerStyles();
      const index = list.findIndex(({ id }) => id === S.style);
      setPref("style", list[(index + 1) % list.length].id);
    }
    else if (k === "g") run("grid", icon);
    else if (k === "c") shuffleColour($("#accentBtn"));
    else if (k === "d") run("dl-png", icon);
  });

  /* ---------- Deep links: #folder/icon ---------- */
  function syncHash() {
    if (isOpen() || document.body.classList.contains("sheet-open")) history.replaceState(null, "", `#${S.style}/${S.cat}${S.sel ? "/" + S.sel : ""}`);
  }
  const isPreset = (id) => styles.some((st) => st.id === id);
  function fromHash() {
    let parts = decodeURIComponent(location.hash.slice(1)).split("/").filter(Boolean);
    if (isPreset(parts[0])) {
      S.style = parts.shift();
      S.view = "folders";
    }
    const [cat, sel] = parts;
    if (CAT[cat]) { S.view = "folders"; openSheet(cat, { sel: BY[sel] ? sel : undefined }); }
  }

  /* ---------- Hero motion: rotating placeholder + headline chip ---------- */
  function startHeroMotion() {
    const wrap = $("#heroSearchWrap"), word = $("#phWord"), chip = $("#hChip img");
    const sync = () => wrap.classList.toggle("has-text", !!hs.value);
    hs.addEventListener("input", sync);
    sync();
    const words = ["“wallet”", "“calendar”", "“chat”", "“home”", "“bell”", "“folder”", "icons"];
    const chipIcons = ["home", "chat", "wallet", "heart", "calendar", "bell"].map((n) => BY[n]).filter(Boolean);
    let wi = words.length - 1, ci = 0;
    const setChip = () => {
      // walk the presets every tick and step the icon each lap, so every pairing shows up
      const st = PRESETS[ci % PRESETS.length].id;
      const ic = chipIcons[(ci + Math.floor(ci / PRESETS.length)) % chipIcons.length];
      chip.src = uri(ic, { style: st, theme: st === "glow" ? "dark" : ui(), accent: false });
    };
    setChip();
    mqDark.addEventListener("change", setChip);
    if (reduceMotion.matches) return;
    setInterval(() => {
      if (document.hidden) return;
      if (!hs.value && document.activeElement !== hs) {
        wi = (wi + 1) % words.length;
        word.animate([{ transform: "none", opacity: 1, filter: "blur(0)" }, { transform: "translateY(-70%)", opacity: 0, filter: "blur(3px)" }],
          { duration: 260, easing: "cubic-bezier(.4,0,1,1)" }).onfinish = () => {
          word.textContent = words[wi];
          word.animate([{ transform: "translateY(70%)", opacity: 0, filter: "blur(3px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }],
            { duration: 420, easing: EASE });
        };
      }
      ci = (ci + 1) % (chipIcons.length * PRESETS.length);
      chip.animate([{ transform: "rotateY(0) scale(1)" }, { transform: "rotateY(90deg) scale(.86)" }], { duration: 220, easing: "cubic-bezier(.4,0,1,1)" })
        .onfinish = () => {
          setChip();
          chip.animate([{ transform: "rotateY(-90deg) scale(.86)" }, { transform: "rotateY(0) scale(1)" }], { duration: 520, easing: "cubic-bezier(.34,1.4,.64,1)" });
        };
    }, 2600);
  }

  /* ---------- About card ---------- */
  function initAbout() {
    const btn = $("#aboutBtn"), pop = $("#aboutPop");
    $("#socLinkedin").href = SOCIAL.linkedin;
    $("#socX").href = SOCIAL.x;
    $("#socInstagram").href = SOCIAL.instagram;
    $("#aboutVer").textContent = `Version ${D.version} · ${plural(ICONS.length, "icon")}`;
    const set = (open) => {
      pop.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open);
    };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(!pop.classList.contains("open")); });
    document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#about")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pop.classList.contains("open")) { set(false); btn.focus(); } });
  }

  /* ---------- Grain bitmap ---------- */
  const grainCache = {};
  function grainURL(white, alpha) {
    const k = white + ":" + alpha;
    if (grainCache[k]) return grainCache[k];
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d"), img = x.createImageData(128, 128), d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = white ? 255 : 0;
      d[i] = d[i + 1] = d[i + 2] = v;
      d[i + 3] = Math.random() * alpha;
    }
    x.putImageData(img, 0, 0);
    return (grainCache[k] = `url(${c.toDataURL("image/png")})`);
  }
  function applyGrain() {
    const root = document.documentElement.style;
    root.setProperty("--grain-lite", grainURL(true, 14));
    root.setProperty("--grain", mqDark.matches ? grainURL(true, 11) : grainURL(false, 12));
  }

  /* ---------- Boot ---------- */
  function boot() {
    applyGrain();
    $(".sh-tools .seg[data-key=style]").innerHTML = styleSegment();
    $(".dock-seg").innerHTML = `<button class="dock-preset" data-dock-style></button>`;
    fillGlyphs();
    $("#eyebrowCount").textContent = `v${D.version} · ${plural(ICONS.length, "icon")}`;
    $("#searchCount").textContent = plural(ICONS.length, "icon");
    startHeroMotion();
    initAbout();
    fromHash();
    renderBentoSkeleton();
    const reveal = () => renderBento();
    (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(reveal, reduceMotion.matches ? 0 : 420));
    syncControls();
  }
  mqDark.addEventListener("change", () => {
    applyGrain(); renderBento(); syncDock(); if (isOpen()) renderChips(); });
  boot();
})();

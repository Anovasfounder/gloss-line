/* GlossLine sections: Icons (the stage), Graphics, Illustrations and Tools, behind one top-left switch.
   Modules register { el, onShow, onHide, onHash }; this file owns the switch, the hash
   prefix (#graphics…, #tools…) and which view is interactive. Load it before the modules. */
(() => {
  const order = ["icons", "graphics", "illustrations", "tools"];
  const views = {};
  let cur = "icons";
  const $ = (s) => document.querySelector(s);
  const nav = $("#topnav"), stage = $("#stage");

  function show(id, { hash = true } = {}) {
    if (!views[id] && id !== "icons") return;
    if (id === cur) return;
    const prev = cur;
    cur = id;
    document.body.dataset.section = id;
    stage.inert = id !== "icons";
    for (const [vid, v] of Object.entries(views)) {
      v.el.inert = vid !== id;
      v.el.setAttribute("aria-hidden", String(vid !== id));
    }
    nav.querySelectorAll("[data-nav]").forEach((b) => b.setAttribute("aria-current", String(b.dataset.nav === id)));
    placeThumb();
    views[prev]?.onHide?.();
    views[id]?.onShow?.();
    if (hash) history.replaceState(null, "", id === "icons" ? location.pathname + location.search : "#" + id);
  }

  // the switch's labels differ in width, so the sliding thumb measures the current button
  function placeThumb() {
    const b = nav.querySelector(`[data-nav="${cur}"]`);
    if (!b) return;
    nav.style.setProperty("--tx", b.offsetLeft - 3 + "px");
    nav.style.setProperty("--tw", b.offsetWidth + "px");
  }
  addEventListener("resize", placeThumb);
  document.fonts?.ready.then(placeThumb);
  placeThumb();

  nav.addEventListener("click", (e) => {
    const b = e.target.closest("[data-nav]");
    if (b) show(b.dataset.nav);
  });

  /* Shared thumbnail rasterizer. A card showing a live SVG full of filters is re-filtered on every
     hover and scroll; the same SVG drawn once into a bitmap paints for free. Jobs run one at a time,
     and a job whose card no longer wants it (the look changed) is skipped. */
  const bitmaps = new Map();
  let chain = Promise.resolve();
  const within = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
  function draw(make, px, smooth) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = c.height = px;
        const x = c.getContext("2d");
        x.imageSmoothingEnabled = smooth;
        x.drawImage(img, 0, 0, px, px);
        res(c.toDataURL("image/webp", 0.9));
      };
      img.onerror = () => rej(new Error("svg"));
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(make());
    });
  }
  function bitmap(key, make, { px = 400, alive = () => true, smooth = true } = {}) {
    const hit = bitmaps.get(key);
    if (hit) { hit.alive.push(alive); return hit.job; }
    const entry = { alive: [alive] };
    entry.job = chain = chain
      .then(() => new Promise((r) => setTimeout(r)))
      .then(() => {
        // skip work nobody needs any more (the look changed before this job's turn)
        if (!entry.alive.some((f) => f())) { bitmaps.delete(key); return null; }
        return within(draw(make, px, smooth), 8000);
      })
      .catch(() => { bitmaps.delete(key); return null; });
    bitmaps.set(key, entry);
    return entry.job;
  }
  window.GLRaster = { bitmap };

  window.GLSections = {
    register(id, api) {
      views[id] = api;
      api.el.inert = true;
      api.el.setAttribute("aria-hidden", "true");
    },
    show,
    current: () => cur,
  };

  // After every module has registered, honour a deep link like #graphics or #tools/showreel
  setTimeout(() => {
    document.body.dataset.section = "icons";
    const h = decodeURIComponent(location.hash.slice(1));
    const id = h.split("/")[0];
    if (views[id]) { show(id, { hash: false }); views[id].onHash?.(h.split("/").slice(1)); }
  });
})();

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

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

  const styles = [
    {
      id: "glass", label: "Glass", render: glass, previewMin: 48,
      hint: "Glass is built for 48 px and up. Below that, switch to Line. Glass SVGs use filters, so place them with <img>.",
    },
    {
      id: "line", label: "Line", render: line, previewMin: 0, react: lineJSX,
      hint: "Line works at any size and is safe to paste inline. The React export follows currentColor.",
    },
  ];
  const styleById = new Map(styles.map((style) => [style.id, style]));
  const getStyle = (id) => styleById.get(id) || styles[0];

  window.GlossLine = { THEMES, ACCENT, glass, line, lineJSX, spec, styles, getStyle,
    render: (icon, o = {}) => getStyle(o.style).render(icon, o.theme || "light", o.accent || false, o.size || 128) };
})();

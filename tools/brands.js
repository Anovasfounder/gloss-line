// Build GlossLine specs for brand logos from Simple Icons (CC0 path data).
// Logos are trademarks of their owners; Simple Icons path data is CC0. Not shipped with the site.
// usage (outside the repo, the site has no dependencies):
//   mkdir /tmp/si && cd /tmp/si && npm i --ignore-scripts simple-icons svgpath
//   node tools/brands.js /tmp/si/node_modules/simple-icons /tmp/si/node_modules/svgpath /tmp/brands.json
//   node tools/append-brands.js icons.js /tmp/brands.json
// Add a brand: put its Simple Icons slug in a GROUPS line (skip slugs already in icons.js).
const fs = require("fs"), path = require("path");
const [siDir, spDir, out] = process.argv.slice(2);
const svgpath = require(path.resolve(spDir));
const meta = JSON.parse(fs.readFileSync(path.join(siDir, "data/simple-icons.json"), "utf8"));
const bySlug = Object.fromEntries(meta.map((m) => [m.slug, m]));

// slug -> [kebab name, extra tags]
const GROUPS = {
  social: ["instagram facebook x threads tiktok snapchat youtube whatsapp telegram discord reddit pinterest tumblr mastodon bluesky twitch signal wechat messenger line quora medium substack bereal", ["social", "app"]],
  creative: ["behance dribbble figma framer webflow wordpress vimeo", ["design", "creative", "tool"]],
  productivity: ["notion trello asana jira confluence clickup miro airtable zapier todoist evernote obsidian calendly loom linear", ["productivity", "work", "tool"]],
  platform: ["google gmail googledrive googlecalendar googlemeet googlemaps apple android googlechrome firefoxbrowser safari brave", ["platform", "browser", "app"]],
  dev: ["github gitlab stackoverflow vercel netlify npm docker claude perplexity deepl", ["developer", "ai", "tool"]],
  media: ["spotify applemusic soundcloud youtubemusic netflix shazam deezer", ["music", "video", "streaming"]],
  money: ["shopify stripe paypal venmo cashapp revolut wise coinbase googlepay phonepe", ["payment", "money", "shop"]],
  travel: ["airbnb uber lyft doordash swiggy zomato tripadvisor", ["travel", "food", "ride"]],
  misc: ["zoom dropbox duolingo patreon producthunt strava steam playstation", ["app", "tool"]],
};
// friendlier kebab names where the slug is run together
const NAME = { googledrive: "google-drive", googlecalendar: "google-calendar", googlemeet: "google-meet", googlemaps: "google-maps",
  googlechrome: "chrome", firefoxbrowser: "firefox", stackoverflow: "stack-overflow", applemusic: "apple-music",
  youtubemusic: "youtube-music", cashapp: "cash-app", googlepay: "google-pay", producthunt: "product-hunt", x: "x-twitter",
  line: "line-app", apple: "apple-logo", steam: "steam-games" };

const rr = (x, y, w, h, r) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}` +
  `H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
// Simple Icons logos sit in a 24 x 24 box; fit that box into `box` units centred on (64, 64)
const fit = (d, box) => svgpath(d).scale(box / 24).translate(64 - box / 2, 64 - box / 2).abs().round(2).toString();

const specs = [], missing = [];
for (const [group, [slugs, tags]] of Object.entries(GROUPS)) {
  for (const slug of slugs.split(" ")) {
    const m = bySlug[slug];
    const file = path.join(siDir, "icons", slug + ".svg");
    if (!m || !fs.existsSync(file)) { missing.push(slug); continue; }
    const d = /<path d="([^"]+)"/.exec(fs.readFileSync(file, "utf8"))[1];
    const words = m.title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    specs.push({
      name: NAME[slug] || slug,
      back: [rr(14, 14, 100, 100, 28)],     // the app tile
      front: [fit(d, 62)],                  // the logo, as the frosted pane
      marks: [],
      line: [rr(17, 17, 94, 94, 26)],       // tile outline
      line_fill: [fit(d, 54)],              // solid logo inside it
      brand: { title: m.title, hex: "#" + m.hex, d: fit(d, 100) },
      category: "brands",
      tags: [...new Set([...words, "brand", "logo", ...tags])].slice(0, 7),
    });
  }
}
fs.writeFileSync(out, JSON.stringify(specs));
console.log(specs.length, "specs; missing:", missing.join(" ") || "none");

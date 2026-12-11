// append brand specs + the Brands category to icons.js, keeping its formatting
const fs = require("fs");
const [file, brandsFile] = process.argv.slice(2);
let s = fs.readFileSync(file, "utf8");
const brands = JSON.parse(fs.readFileSync(brandsFile, "utf8"));
// add the Brands category once; skip brands that are already in the file
const have = new Set([...s.matchAll(/"name":\s*"([^"]+)"/g)].map((m) => m[1]));
const fresh = brands.filter((b) => !have.has(b.name));
const catAnchor = '   "blurb": "Money and payments"\n  }\n ],';
if (!s.includes('"id": "brands"')) s = s.replace(catAnchor, '   "blurb": "Money and payments"\n  },\n  {\n   "id": "brands",\n   "label": "Brands",\n   "symbol": "instagram",\n   "blurb": "Social apps and tools"\n  }\n ],');
const end = "\n  }\n ]\n};";
if (!s.trimEnd().endsWith(end.trim())) throw new Error("end anchor");
if (!fresh.length) { console.log("nothing new"); process.exit(0); }
const body = fresh.map((b) => "  " + JSON.stringify(b)).join(",\n");
s = s.trimEnd().slice(0, -end.trim().length) + "},\n" + body + "\n ]\n};\n";
fs.writeFileSync(file, s);
console.log("appended", fresh.length, "skipped", brands.length - fresh.length);

// Builds content/rebuild/assets.json (width/height/alt/caption per filename) from asset-inventory.md.
// Usage: node scripts/import-assets.mjs <path-to-EBBATECH-WEBSITE-HANDOVER>
import fs from "node:fs";
import path from "node:path";
const root = process.argv[2];
const md = fs.readFileSync(path.join(root, "asset-inventory.md"), "utf8");
const out = {};
for (const line of md.split("\n")) {
  const c = line.split("|").map((s) => s.trim());
  if (!/^\d+$/.test(c[1] || "")) continue;
  const [, , file, , , dims, size, where, alt] = c;
  const m = dims.match(/(\d+)×(\d+)/);
  out[file] = m ? { width: +m[1], height: +m[2], alt: alt } : { alt };
}
fs.writeFileSync(path.join(process.cwd(), "content/rebuild/assets.json"), JSON.stringify(out, null, 2) + "\n");
console.log(Object.keys(out).length);

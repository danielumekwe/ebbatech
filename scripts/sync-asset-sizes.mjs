// Keeps content/rebuild/assets.json (width/height per image) in step with the files in
// public/assets, so an image added through Pages CMS needs no manual size entry.
// Existing alt text from asset-inventory.md is preserved. Images are never modified.
import fs from "node:fs";
import path from "node:path";

const root = "public/assets";
const file = "content/rebuild/assets.json";
const assets = JSON.parse(fs.readFileSync(file, "utf8"));

function size(buf) {
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const t = buf.toString("ascii", 12, 16);
    if (t === "VP8X") return [buf.readUIntLE(24, 3) + 1, buf.readUIntLE(27, 3) + 1];
    if (t === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (t === "VP8L") { const b = buf.readUInt32LE(21); return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]; }
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}

let changed = 0;
const seen = new Map();
for (const f of fs.readdirSync(root, { recursive: true })) {
  if (!/\.(webp|png|jpe?g)$/i.test(f)) continue;
  const name = path.basename(f);
  if (seen.has(name)) { console.error(`Duplicate image name "${name}" in ${seen.get(name)} and ${f}. Rename one.`); process.exit(1); }
  seen.set(name, f);
  const dims = size(fs.readFileSync(path.join(root, f)));
  if (!dims) continue; // not an image the site can size (for example an icon format); validation reports real usage
  const entry = assets[name] ?? (assets[name] = {});
  if (entry.width !== dims[0] || entry.height !== dims[1]) { entry.width = dims[0]; entry.height = dims[1]; changed++; }
}
if (changed) fs.writeFileSync(file, JSON.stringify(assets, null, 2) + "\n");
console.log(`Image sizes checked: ${seen.size} files, ${changed} updated.`);

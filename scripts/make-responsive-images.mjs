// Writes smaller WebP copies of the original images to public/assets/resized/ for responsive srcset,
// and lists them in content/rebuild/resized.json. The original files are never touched.
// Run again after adding images: node scripts/make-responsive-images.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 800, 1200];
const out = "public/assets/resized";
fs.mkdirSync(out, { recursive: true });
const manifest = {};
const roots = ["public/assets", "public/assets/projects"];
for (const root of roots) {
  for (const f of fs.readdirSync(root)) {
    if (!/\.(webp|png|jpe?g)$/i.test(f) || f === "logo.webp" || f.startsWith("chevron")) continue;
    const meta = await sharp(path.join(root, f)).metadata();
    const key = (root.endsWith("projects") ? "projects/" : "") + f;
    const base = key.replace(/\.[^.]+$/, "").replace("/", "__");
    const sizes = WIDTHS.filter((w) => w < (meta.width ?? 0) - 100);
    for (const w of sizes) {
      const file = `${out}/${base}-${w}.webp`;
      if (!fs.existsSync(file)) await sharp(path.join(root, f)).resize({ width: w }).webp({ quality: 78 }).toFile(file);
    }
    if (sizes.length) manifest[key] = sizes;
  }
}
fs.writeFileSync("content/rebuild/resized.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(`${Object.keys(manifest).length} images with variants`);

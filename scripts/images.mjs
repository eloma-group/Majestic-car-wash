// Generate responsive WebP versions of every JPG/PNG in public/assets/{orig,web}.
//   node scripts/images.mjs
// Writes public/assets/img/<name>-<hash>-<width>.webp (content-hashed, so they can be cached forever)
// and src/data/images.gen.json, which the <Img> component reads to build src/srcset/width/height.
// Run it again after adding or replacing an image; unchanged images are skipped.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/assets/img');
const manifestFile = path.join(root, 'src/data/images.gen.json');
const SOURCES = ['orig', 'web'];
const WIDTHS = [480, 800, 1200, 1600];
const QUALITY = 72;

fs.mkdirSync(outDir, { recursive: true });
const manifest = {};
const keep = new Set();

for (const dir of SOURCES) {
  const abs = path.join(root, 'public/assets', dir);
  for (const file of fs.readdirSync(abs).filter(f => /\.(jpe?g|png)$/i.test(f)).sort()) {
    const src = path.join(abs, file);
    const buf = fs.readFileSync(src);
    const hash = crypto.createHash('sha1').update(buf).update(String(QUALITY)).digest('hex').slice(0, 8);
    const base = path.parse(file).name;
    const { width, height } = await sharp(buf).metadata();
    const widths = [...new Set([...WIDTHS.filter(w => w < width), Math.min(width, WIDTHS.at(-1))])].sort((a, b) => a - b);
    const variants = [];
    for (const w of widths) {
      const name = `${base}-${hash}-${w}.webp`;
      keep.add(name);
      const out = path.join(outDir, name);
      if (!fs.existsSync(out)) await sharp(buf).resize({ width: w }).webp({ quality: QUALITY, effort: 6 }).toFile(out);
      variants.push([w, `/assets/img/${name}`]);
    }
    manifest[`/assets/${dir}/${file}`] = { w: width, h: height, v: variants };
  }
}

// remove stale variants
for (const f of fs.readdirSync(outDir)) if (!keep.has(f)) fs.rmSync(path.join(outDir, f));

fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 1) + '\n');
const total = fs.readdirSync(outDir).reduce((s, f) => s + fs.statSync(path.join(outDir, f)).size, 0);
console.log(`${Object.keys(manifest).length} images, ${keep.size} variants, ${(total / 1048576).toFixed(1)} MB`);

// One-off: build favicons from the crown in the logo (white crown on brand red).
//   node scripts/favicon.mjs
import fs from 'node:fs';
import sharp from 'sharp';

// The crown is the "M" of the logo; its right spike overlaps the "A", so crop wide and erase the A's leg
const CROP = { left: 0, top: 0, width: 318, height: 196 };
const { data, info } = await sharp('public/assets/orig/logo.png').extract(CROP).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (x > 296 && y > 98) data[(y * info.width + x) * 4 + 3] = 0;
const crown = await sharp(data, { raw: info }).trim().png().toBuffer();
const icon = async size => {
  const inner = Math.round(size * (size <= 48 ? 0.92 : 0.8));
  const c = await sharp(crown).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: '#E31B23' } })
    .composite([{ input: c, gravity: 'center' }]).png().toBuffer();
};
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(icon));
// ICO container with embedded PNGs
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let off = head.length;
pngs.forEach((p, i) => {
  const e = 6 + 16 * i, s = sizes[i];
  head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(p.length, e + 8); head.writeUInt32LE(off, e + 12); off += p.length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs]));
fs.writeFileSync('public/apple-touch-icon.png', await icon(180));
fs.writeFileSync('public/icon-512.png', await icon(512));
console.log('favicons written');

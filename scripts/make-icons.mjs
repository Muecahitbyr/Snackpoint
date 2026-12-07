// Generates the small logo variants, favicon.ico and the link preview image
// (og-image.jpg, 1200 × 630) from public/logo.jpg and public/icon-192.png.
// Run again after replacing the logo: node scripts/make-icons.mjs
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const PUBLIC = new URL('../public/', import.meta.url);
const path = (name) => new URL(name, PUBLIC).pathname;

// Logo in the widths the pages actually show (30 to 331 CSS px, 2x screens).
for (const width of [96, 192, 400]) {
  await sharp(path('logo.jpg')).resize({ width }).webp({ quality: 80 }).toFile(path(`logo-${width}.webp`));
}

// favicon.ico: PNG images (16, 32, 48 px) in an ICO container.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((size) => sharp(path('icon-192.png')).resize(size, size).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(size, entry);
  header.writeUInt8(size, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(pngs[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += pngs[i].length;
});
await writeFile(path('favicon.ico'), Buffer.concat([header, ...pngs]));

// Link preview (WhatsApp, Facebook, X, …): logo left, name and services right.
const W = 1200;
const H = 630;
const LOGO = 430;
const background = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff4e6"/>
      <stop offset="1" stop-color="#ffe0c2"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="${H - 18}" width="${W}" height="18" fill="#e0201f"/>
  <text x="560" y="250" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="88" font-weight="800" fill="#1a1a1a">SnackPoint</text>
  <text x="560" y="320" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="46" font-weight="700" fill="#e0201f">Kaufbeuren</text>
  <text x="560" y="410" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="34" font-weight="500" fill="#444">Kiosk · Hermes PaketShop · Lotto</text>
  <text x="560" y="462" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" font-weight="500" fill="#666">Neugablonzer Str. 25, 87600 Kaufbeuren</text>
</svg>`);
const mask = Buffer.from(`<svg width="${LOGO}" height="${LOGO}"><rect width="${LOGO}" height="${LOGO}" rx="48" ry="48"/></svg>`);
const logo = await sharp(path('logo.jpg'))
  .resize(LOGO, LOGO, { fit: 'cover', position: 'top' })
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();
await sharp(background)
  .composite([{ input: logo, left: 80, top: Math.round((H - 18 - LOGO) / 2) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path('og-image.jpg'));

console.log('✓ logo-96/192/400.webp, favicon.ico, og-image.jpg');

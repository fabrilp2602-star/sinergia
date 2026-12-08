import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, 'public', 'images', 'og', 'sinergia-og.svg'), 'utf8');
const output = path.join(root, 'public', 'images', 'og', 'sinergia-og.png');

await sharp(Buffer.from(svg.replace('href="/images/brand/sinergia-icon.png"', 'href="' + path.join(root, 'public', 'images', 'brand', 'sinergia-icon.png') + '"')))
  .png()
  .resize(1200, 630)
  .toFile(output);

console.log(`Generated ${output}`);

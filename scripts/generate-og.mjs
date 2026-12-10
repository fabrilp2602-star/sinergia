import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, 'public', 'images', 'og', 'sinergia-og.svg'), 'utf8');
const output = path.join(root, 'public', 'images', 'og', 'sinergia-og-logo.png');
const logo = fs.readFileSync(path.join(root, 'public', 'images', 'brand', 'sinergia-icon.png')).toString('base64');

await sharp(Buffer.from(svg.replace('href="/images/brand/sinergia-icon.png"', `href="data:image/png;base64,${logo}"`)))
  .png()
  .resize(1200, 630)
  .toFile(output);

console.log(`Generated ${output}`);

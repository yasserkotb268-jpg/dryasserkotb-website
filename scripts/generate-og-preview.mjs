import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import sharp from 'sharp';

const root = process.cwd();
const source = join(root, 'public', 'photos', 'yk7-official-portrait.jpg');
const destination = join(root, 'public', 'social', 'vision-mission-preview-bold.jpg');
const legacyDestination = join(root, 'public', 'social', 'vision-mission-preview.jpg');
const scene = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">'
 + '<defs><linearGradient id="base" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2c3137"/><stop offset=".42" stop-color="#12161b"/><stop offset="1" stop-color="#0a0b0e"/></linearGradient><linearGradient id="stripe" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6f0c15"/><stop offset="1" stop-color="#f13743"/></linearGradient></defs>'
 + '<rect width="1200" height="630" fill="url(#base)"/>'
 + '<path d="M0 0 L560 0 L360 630 L0 630Z" fill="#101419"/><path d="M470 0L510 0L260 630L220 630Z" fill="url(#stripe)" opacity=".65"/>'
 + '<path d="M500 0L516 0L270 630L254 630Z" fill="#b52632"/>'
 + '<path d="M1150 0 L1200 0L1200 180Z" fill="#70131b" opacity=".48"/>'
 + '<path d="M495 574H1162" stroke="#7c2129" stroke-width="2"/><path d="M700 106H1140" stroke="#bc303c" stroke-width="2"/>'
 + '<path d="M725 349H1142" stroke="#c12b36" stroke-width="3"/></svg>';

// Render the lettering once with Noto Naskh Arabic Bold so build hosts use identical glyphs.
// To change the copy, run node scripts/render-vision-type.mjs with that font installed.
const typography = await readFile(join(root, 'scripts', 'vision-preview-type.png'));
const photo = await sharp(source)
  .extract({left: 0, top: 65, width: 1064, height: 1425})
  .resize(414, 560, {fit: 'cover', position: 'attention'})
  .png()
  .toBuffer();
const mask = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="414" height="560"><rect width="414" height="560" rx="15" fill="white"/></svg>');
const roundedPhoto = await sharp(photo).composite([{input:mask,blend:'dest-in'}]).png().toBuffer();
const border = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect x="42" y="33" width="418" height="564" rx="18" fill="none" stroke="#d03a48" stroke-width="3"/></svg>');
await mkdir(join(root,'public','social'),{recursive:true});
await sharp(Buffer.from(scene))
  .composite([{input:roundedPhoto,left:44,top:35},{input:border,left:0,top:0},{input:typography,left:0,top:0}])
  .flatten({background:'#151515'})
  .jpeg({quality:95, chromaSubsampling:'4:4:4',mozjpeg:true})
  .toFile(destination);
await copyFile(destination, legacyDestination);

await copyFile(destination, join(root,'public','social','vision-mission-preview-amiri.jpg'));

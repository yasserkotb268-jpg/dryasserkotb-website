import { copyFile } from 'node:fs/promises';
import { join } from 'node:path';

// Keep previously shared image URLs working with the current website poster.
const dir = join(process.cwd(), 'public', 'social');
for (const name of ['vision-mission-preview.jpg', 'vision-mission-preview-amiri.jpg', 'vision-mission-preview-bold.jpg']) {
  await copyFile(join(dir, 'vision-yk7.jpg'), join(dir, name));
}

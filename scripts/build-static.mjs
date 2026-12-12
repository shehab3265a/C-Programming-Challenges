import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const PUBLIC_FILES = [
  'index.html',
  'track.html',
  'section1.html',
  'section2.html',
  'section3.html',
  'section4.html',
  'section5.html',
  'section6.html',
  'section7.html',
  'section8.html',
  'style.css',
  'script.js',
  'api-sources.js',
  'oop-challenges.js',
  'data/curated-feed.json',
  'robots.txt',
  'google77b358a148cffa7f.html'
];

async function build() {
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });

  for (const rel of PUBLIC_FILES) {
    const src = path.join(ROOT, rel);
    const dest = path.join(DIST, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
  }

  console.log(`Built ${PUBLIC_FILES.length} static assets into dist/`);
}

build().catch((err) => {
  console.error('Static build failed:', err);
  process.exit(1);
});

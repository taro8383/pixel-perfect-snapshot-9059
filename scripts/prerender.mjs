import { cp, mkdir, readFile, readdir, rm, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = process.cwd();
const source = join(root, '.output', 'public');
const destination = join(root, 'dist');
const routes = [
  '',
  'guides',
  'guides/montenegro-relocation-concierge-vs-law-firm',
  'guides/bank-account-and-residency-catch-22',
  'guides/montenegro-residency-routes-2026-2027',
];

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function copyRecursive(from, to) {
  await mkdir(to, { recursive: true });
  for (const entry of await readdir(from, { withFileTypes: true })) {
    const sourcePath = join(from, entry.name);
    const targetPath = join(to, entry.name);
    if (entry.isDirectory()) await copyRecursive(sourcePath, targetPath);
    else await cp(sourcePath, targetPath);
  }
}

if (!(await exists(source))) {
  console.error('[prerender] No static output found at .output/public. Did vite build run?');
  process.exit(1);
}

await rm(destination, { recursive: true, force: true });
await copyRecursive(source, destination);

for (const route of routes) {
  const file = join(destination, route, 'index.html');
  if (!(await exists(file))) {
    console.error(`[prerender] Missing prerendered page: ${route || '/'} -> ${relative(root, file)}`);
    process.exit(1);
  }
  const html = await readFile(file, 'utf8');
  if (!html.includes('<title>')) {
    console.error(`[prerender] No <title> in prerendered page: ${route || '/'}`);
    process.exit(1);
  }
  console.log(`[prerender] ${route || '/'} -> dist/${route}/index.html`);
}

console.log('[prerender] Static site ready in dist/');

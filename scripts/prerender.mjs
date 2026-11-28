import { cp, copyFile, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const publicDir = join(root, 'public');
const siteUrl = (
  process.env.VITE_SITE_URL ||
  process.env.SITE_URL ||
  'https://taro8383.github.io/pixel-perfect-snapshot-9059'
).replace(/\/$/, '');

const routes = [
  {
    path: '',
    title: 'Montenegro Landing Pad | Your arrival, thoughtfully handled',
    description: 'Nationwide arrival concierge in Montenegro. Verified apartment viewings, airport pickup, SIM setup and lawyer and bank handoffs in 14 days.',
    faqs: [
      { question: 'Do you guarantee residency or bank accounts?', answer: 'No. Decisions belong to the authorities and banks. We coordinate document sequence and introduce licensed professionals.' },
      { question: 'What is included in the €599 founding beta?', answer: 'Airport pickup, bridge stay, SIM setup, 5+ verified viewings in 72 hours, lease checks and vetted local handoffs.' },
      { question: 'Which cities do you cover?', answer: 'Tivat, Kotor, Budva, Podgorica, Danilovgrad, Kolašin and Bar, plus surrounding areas.' },
    ],
  },
  {
    path: 'guides',
    title: 'Montenegro relocation guides (2026) | Montenegro Landing Pad',
    description: 'Practical 2026 guides to Montenegro residency, banking and arrival coordination.',
    faqs: [
      { question: 'Are these guides legal advice?', answer: 'No. Confirm final filings with a licensed Montenegrin attorney or accountant.' },
      { question: 'How current is the information?', answer: 'Every guide is reviewed against 2026 rules and carries a last-updated date.' },
      { question: 'Can you help me act on this?', answer: 'Yes. We coordinate document readiness, arrival logistics and local handoffs.' },
    ],
  },
  {
    path: 'guides/montenegro-relocation-concierge-vs-law-firm',
    title: 'Montenegro relocation concierge vs. law firm vs. DIY (2026 comparison)',
    description: 'Compare arrival concierge, law firm and DIY relocation with transparent €599 pricing and timelines.',
    faqs: [
      { question: 'Does a relocation concierge replace a lawyer?', answer: 'No. Lawyers handle MUP filings and notarized contracts. We coordinate practical arrival steps.' },
      { question: 'Why not just use a real estate agent?', answer: 'Agents are usually paid by landlords. We take no kickbacks and our fixed fee keeps our loyalty with you.' },
      { question: 'What exactly is guaranteed?', answer: '5+ verified viewings in 72 hours, or a full refund plus €300 toward bridge accommodation.' },
    ],
  },
  {
    path: 'guides/bank-account-and-residency-catch-22',
    title: 'Opening a bank account in Montenegro as a foreigner (2026 SEPA guide)',
    description: 'Solve the bank account and residence permit Catch-22, including SEPA transfers and May 2026 property rules.',
    faqs: [
      { question: 'Can I open a resident account before residency?', answer: 'Usually no. Banks typically require a valid residence permit for resident accounts.' },
      { question: 'What changed with SEPA?', answer: 'Montenegro became operationally SEPA-compliant in October 2025, making euro transfers faster and cheaper.' },
      { question: 'Do I need a bank account to buy property?', answer: 'From May 12, 2026, purchases of €10,000 or more must pass through a Montenegrin bank account.' },
    ],
  },
  {
    path: 'guides/montenegro-residency-routes-2026-2027',
    title: 'Montenegro residence permit routes for 2026 and 2027',
    description: 'Compare company formation, property ownership, employment and family reunification routes with MUP timelines.',
    faqs: [
      { question: 'How long does a permit take?', answer: 'Typical MUP processing is 30 to 40 days. Annual renewals apply.' },
      { question: 'What is the property threshold?', answer: 'A residential property with tax-assessed value of at least €150,000 is commonly applied.' },
      { question: 'Is the digital nomad permit still available?', answer: 'The transition window closes at the end of 2026. Confirm timing with MUP and a licensed attorney.' },
    ],
  },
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

function jsonLd(route) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: route.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function headTags(route) {
  const canonical = `${siteUrl}/${route.path}`.replace(/\/$/, '') || siteUrl;
  return [
    `<title>${route.title}</title>`,
    `<meta name="description" content="${route.description}"/>`,
    `<meta property="og:title" content="${route.title}"/>`,
    `<meta property="og:description" content="${route.description}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:url" content="${canonical}"/>`,
    `<link rel="canonical" href="${canonical}"/>`,
    `<script type="application/ld+json">${jsonLd(route)}</script>`,
  ];
}

function fallbackHtml(route) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>${headTags(route).join('')}</head><body><div id="root"></div><noscript>Enable JavaScript to view the Montenegro Landing Pad guides.</noscript></body></html>`;
}

async function withHeadTags(html, route) {
  const tags = headTags(route).filter(tag => {
    if (tag.startsWith('<title>')) return !/<title>/.test(html);
    if (tag.includes('rel="canonical"')) return !html.includes('rel="canonical"');
    if (tag.includes('application/ld+json')) return !html.includes('application/ld+json');
    if (tag.includes('og:url')) return !html.includes('og:url');
    if (tag.includes('og:title')) return !html.includes('og:title');
    if (tag.includes('og:description')) return !html.includes('og:description');
    if (tag.startsWith('<meta name="description"')) return !html.includes('name="description"');
    return true;
  });
  if (!tags.length) return html;
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${tags.join('')}</head>`);
  return `${tags.join('')}${html}`;
}

// Prefer Nitro's prerendered output. Fall back to Vite's client build directory.
const candidates = [join(root, '.output', 'public'), join(root, 'dist', 'client')];
let source;
for (const candidate of candidates) {
  if (await exists(candidate)) {
    source = candidate;
    break;
  }
}
let staging;

if (!source && await exists(join(dist, 'index.html'))) {
  staging = join(tmpdir(), `mlp-prerender-${Date.now()}`);
  await copyRecursive(dist, staging);
  source = staging;
}

if (!source) {
  console.error('[prerender] No static build output found. Expected .output/public, dist/client or an existing dist/index.html.');
  process.exit(1);
}

// If the source is nested inside dist, stage it before clearing dist.
if (!staging && source.startsWith(dist)) {
  staging = join(tmpdir(), `mlp-prerender-${Date.now()}`);
  await copyRecursive(source, staging);
  source = staging;
}

await rm(dist, { recursive: true, force: true });
await copyRecursive(source, dist);

for (const asset of ['404.html', 'robots.txt', 'sitemap.xml', '.nojekyll']) {
  const from = join(publicDir, asset);
  const to = join(dist, asset);
  if (await exists(from)) await copyFile(from, to);
}

// Keep the SPA fallback redirect pointed at the deployed base path.
const deployBasePath = new URL(siteUrl).pathname.replace(/\/$/, '') || '';
const notFoundTemplate = await readFile(join(publicDir, '404.html'), 'utf8');
await writeFile(
  join(dist, '404.html'),
  notFoundTemplate.replaceAll('__BASE_PATH__', deployBasePath),
  'utf8',
);

for (const route of routes) {
  const target = join(dist, route.path, 'index.html');
  await mkdir(join(dist, route.path), { recursive: true });
  const html = await exists(target) ? await readFile(target, 'utf8') : null;
  const content = html ? await withHeadTags(html, route) : fallbackHtml(route);
  await writeFile(target, content, 'utf8');
  console.log(`[prerender] ${route.path || '/'} -> dist/${route.path}/index.html`);
}

// GitHub Pages can be configured to publish from /<repo>/docs instead of Actions.
// Mirror the finished site there so branch-source deployments also work.
const docs = join(root, 'docs');
if (await exists(docs)) await rm(docs, { recursive: true, force: true });
await copyRecursive(dist, docs);

console.log('[prerender] Static site ready in dist/ and docs/');

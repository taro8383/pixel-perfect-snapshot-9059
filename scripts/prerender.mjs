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
  {
    path: 'guides/renting-apartment-montenegro-long-term',
    title: 'Renting an apartment in Montenegro as a foreigner (2026 guide)',
    description: 'How to secure a legitimate 12-month lease in Montenegro without falling for June 1st coastal summer-eviction traps, deposit scams, or un-notarized MUP contracts.',
    faqs: [
      { question: 'Can a winter-only lease be extended for summer?', answer: 'Usually not. Many coastal landlords write October to May terms to relet to tourists from June 1st.' },
      { question: 'How much deposit is normal in Montenegro?', answer: 'One month of rent is standard. Luxury units may ask for two or three months in writing.' },
      { question: 'Why does the lease need to be notarized?', answer: 'MUP residency files rely on a registered 12-month lease for your boravak application.' },
    ],
  },
  {
    path: 'guides/cost-of-living-montenegro-2026',
    title: 'Cost of living in Montenegro in 2026: realistic monthly budgets',
    description: 'Real 2026 monthly budgets for expats, remote workers, couples, and families in Montenegro across Tivat, Budva, Podgorica, Bar, Kolašin, and Danilovgrad.',
    faqs: [
      { question: 'How much does a solo remote worker need each month?', answer: 'A realistic 2026 range is €1,200 to €1,800, with coastal hubs at the top of the range.' },
      { question: 'What buffer should I bring before I land?', answer: 'Plan for €3,000 to €5,000 to cover deposits, a bridge hotel, fees, and basic setup.' },
      { question: 'Is the coast much more expensive than Podgorica?', answer: 'Yes, mainly on rent. Inland towns offer substantially lower monthly rents.' },
    ],
  },
  {
    path: 'guides/moving-to-montenegro-checklist',
    title: 'Moving to Montenegro checklist: your first 30 days (2026 edition)',
    description: 'Step-by-step 2026 Montenegro arrival checklist covering pre-flight apostilles, 24-hour White Card registration, eSIMs, 12-month leases, SEPA banking, and utilities.',
    faqs: [
      { question: 'What happens if I miss the 24-hour White Card registration?', answer: 'Missing Bijeli Karton can bring a €60 to €600 border exit fine. Register within the first 24 hours.' },
      { question: 'Can I open a bank account before I have residency?', answer: 'A resident account usually needs a valid boravak permit. Sequence the lease and MUP filing first.' },
      { question: 'Do Uber, Bolt, or Wolt operate in Montenegro?', answer: 'No. Glovo works in the main hubs. Plan on local taxis or trusted rides.' },
    ],
  },
  {
    path: 'locations',
    title: 'Montenegro relocation guides by location (2026) | Montenegro Landing Pad',
    description: 'Compare Tivat, Kotor, Budva, Podgorica, Kolašin, Danilovgrad, Bar, and Ulcinj with 2026 rent ranges, airport times, and local move advice.',
    faqs: [
      { question: 'Which part of Montenegro should I choose?', answer: 'Compare airport access, indicative rent, and the local checks in each hub guide.' },
      { question: 'Are these rent figures live quotes?', answer: 'No. They are indicative 2026 monthly ranges for one and two-bedroom homes.' },
      { question: 'Do the location guides include lease advice?', answer: 'Yes. Each guide covers local lease traps and links to the renting and cost of living guides.' },
    ],
  },
  {
    path: 'locations/tivat-kotor-bay-relocation',
    title: 'Moving to Tivat and Kotor Bay: 2026 expat relocation guide',
    description: 'Relocating to Tivat, Porto Montenegro, Kotor, or Perast in 2026. Airport transfers, realistic €400 to €900 rents, fiber internet, and avoiding coastal lease traps.',
    faqs: [
      { question: 'Is Tivat or Kotor better for year-round living?', answer: 'Tivat offers marina amenities and airport access, while Kotor offers more character and lower rents.' },
      { question: 'Do I need a car in Tivat or Kotor?', answer: 'Tivat is walkable, but parking near Kotor old town is tight and a car helps.' },
      { question: 'Is fiber internet reliable in stone buildings?', answer: 'Coverage is broad, but older stone buildings need an address-level installation check.' },
    ],
  },
  {
    path: 'locations/budva-riviera-relocation',
    title: 'Moving to Budva Riviera: year-round living and rental guide (2026)',
    description: 'What to know before moving to Budva, Becici, or Przno in 2026. Securing 12-month leases without June 1st summer evictions, winter vs. summer traffic, and rent costs.',
    faqs: [
      { question: 'How do I avoid a June 1st summer eviction?', answer: 'Get a written 12-month term and have the landlord sign and notarize it before paying a deposit.' },
      { question: 'Is Budva livable outside the tourist season?', answer: 'Yes. Becici and Przno are quiet from October to April with easier parking.' },
      { question: 'How bad is traffic in July and August?', answer: 'The coastal road slows and parking near the old town becomes scarce.' },
    ],
  },
  {
    path: 'locations/podgorica-relocation',
    title: 'Moving to Podgorica: practical capital living and rental guide (2026)',
    description: 'Why remote workers and families choose Podgorica in 2026. €250 to €700 rents, TGD airport proximity, broad urban fiber, private healthcare, and central highway access.',
    faqs: [
      { question: 'Why choose Podgorica over the coast?', answer: 'Lower rents, better healthcare access, and easier year-round errands.' },
      { question: 'Which neighbourhood suits newcomers?', answer: 'City Kvart, Preko Morace, Gorica C, and Zabjelo each suit a different budget and lifestyle.' },
      { question: 'How hot does Podgorica get in summer?', answer: 'Summers are hot, so confirm working air conditioning before signing.' },
    ],
  },
  {
    path: 'locations/kolasin-relocation',
    title: 'Moving to Kolasin: mountain living, rentals, and winter prep (2026)',
    description: 'Relocating to Kolasin, Montenegro in 2026. Highway access to Podgorica, €250 to €650 indicative rents, winter heating and insulation checks, and fiber internet.',
    faqs: [
      { question: 'How do I get to Kolasin from the airports?', answer: 'Podgorica Airport is roughly 65 minutes away, while Tivat takes 120 to 150 minutes.' },
      { question: 'Is Kolasin good for remote work?', answer: 'Yes, if you confirm year-round fiber and a reliable winter heating plan.' },
      { question: 'What winter checks matter most?', answer: 'Insulation, heating capacity, snow-ready road access, and fiber availability.' },
    ],
  },
  {
    path: 'locations/danilovgrad-relocation',
    title: 'Living in Danilovgrad: family homes, space, and Podgorica access (2026)',
    description: 'Moving to Danilovgrad, Montenegro in 2026. Quiet valley living 25 minutes from Podgorica, houses with gardens, lower rents (€250 to €650), and utility checks.',
    faqs: [
      { question: 'Is Danilovgrad close enough to commute?', answer: 'Yes. The valley is about 25 minutes from Podgorica by car.' },
      { question: 'Can I keep pets or start a garden?', answer: 'Yes. Houses with gardens are more common here than on the coast.' },
      { question: 'What utilities should I check?', answer: 'Confirm broadband, water supply, and electrical capacity at the exact address.' },
    ],
  },
  {
    path: 'locations/bar-ulcinj-relocation',
    title: 'Moving to Bar and Ulcinj: affordable year-round coastal living (2026)',
    description: 'Relocating to Bar or Ulcinj in 2026. Flat walkable coastal living 25 to 30% cheaper than Budva, €300 to €750 rents, port/rail access, and hillside utility checks.',
    faqs: [
      { question: 'Is Bar cheaper than Budva?', answer: 'Yes. Comparable long-term homes typically run 25 to 30 percent below Budva.' },
      { question: 'How do I reach Bar and Ulcinj?', answer: 'Podgorica Airport is 45 to 60 minutes via the Sozina tunnel, and Tivat takes 60 to 90 minutes.' },
      { question: 'Should I worry about hillside utilities?', answer: 'Check water pressure and power stability, and plan a UPS for work equipment.' },
    ],
  },
  {
    path: 'guides/white-card-bijeli-karton-registration',
    title: 'Montenegro White Card (Bijeli Karton) 24-hour registration guide (2026)',
    description: "How Montenegro's 24-hour White Card (Bijeli Karton) tourist registration works in 2026, municipal tourist tax costs, and how to avoid €60 to €600 border exit fines.",
    faqs: [
      { question: 'Who registers me for the White Card?', answer: 'Licensed hosts register within 12 hours. Otherwise you register yourself within 24 hours.' },
      { question: 'How much is the tourist tax?', answer: 'Municipal tourist tax is roughly €1 per adult per night.' },
      { question: 'Can I skip the White Card if applying for residency?', answer: 'No. Keep the stamped slip for your MUP filing.' },
    ],
  },
  {
    path: 'guides/montenegro-utilities-epcg-water-internet',
    title: 'Setting up utilities and fiber internet in Montenegro (2026 guide)',
    description: 'How electricity (EPCG/CEDIS), water (Vodovod), garbage (Komunalno), and fiber internet (Telekom, ONE, m:tel) work for long-term renters in Montenegro.',
    faqs: [
      { question: 'Are utilities included in rent?', answer: 'Usually not. Electricity, water, garbage, and internet are billed separately.' },
      { question: 'How do I verify fiber?', answer: 'Check the exact address with Telekom, ONE, and m:tel and confirm optical fiber rather than coax.' },
      { question: 'What about rural power cuts?', answer: 'Use a UPS for your router, laptop, and fridge.' },
    ],
  },
  {
    path: 'guides/montenegro-sim-esim-and-local-apps',
    title: 'Montenegro SIM cards, 5G eSIMs, and essential local apps (2026)',
    description: 'Best 2026 Montenegro eSIM and local +382 SIM plans (Telekom, ONE, m:tel), plus which delivery, taxi, and payment apps actually work on the ground.',
    faqs: [
      { question: 'Which carrier should I use?', answer: 'Telekom, ONE, and m:tel all sell 5G tourist plans with ID verification.' },
      { question: 'Why do I need a +382 number?', answer: 'Landlords and tradespeople use WhatsApp and Viber locally.' },
      { question: 'Which apps work?', answer: 'Glovo works in the main hubs. Uber, Bolt, and Wolt do not.' },
    ],
  },
  {
    path: 'guides/apostilles-and-court-translators-montenegro',
    title: 'Apostilles and court-appointed translators in Montenegro (2026 guide)',
    description: 'Which documents must be apostilled before flying to Montenegro and why court-appointed Montenegrin translators are mandatory for MUP, leases, and property.',
    faqs: [
      { question: 'Which documents need apostilles?', answer: 'Criminal record under 6 months, marriage certificate, and children’s birth certificates.' },
      { question: 'Can a friend translate documents?', answer: 'No. A court-appointed sudski tumac is required for official filings.' },
      { question: 'What should I budget?', answer: 'Around €15 per page and €35 per hour for live interpretation.' },
    ],
  },
  {
    path: 'guides/finding-reliable-tradespeople-montenegro',
    title: 'How to find reliable plumbers, electricians, and repair techs in Montenegro',
    description: 'Why Google Maps fails for home repairs in Montenegro, how to avoid foreigner pricing markups, and how our 20+ vetted local tradespeople network works.',
    faqs: [
      { question: 'Why does Google Maps fail?', answer: 'Listings are stale. Local work runs on trusted introductions.' },
      { question: 'How do I avoid foreigner pricing?', answer: 'Get written scope and price, seek a second quote, and use vetted locals.' },
      { question: 'What should I service seasonally?', answer: 'Air conditioning before summer and heating before winter.' },
    ],
  },
  {
    path: 'guides/montenegro-private-healthcare-and-insurance',
    title: 'Healthcare and health insurance in Montenegro for expats (2026 guide)',
    description: 'Navigating public vs. private clinics in Montenegro in 2026, mandatory health insurance for residence permits, emergency coverage limits, and pharmacy rules.',
    faqs: [
      { question: 'Do I need insurance for residency?', answer: 'Yes. Confirm the required policy with your attorney before purchase.' },
      { question: 'What coverage limit?', answer: 'At least €30,000, with €50,000 to €100,000 for families and outdoor activities.' },
      { question: 'Can I buy antibiotics without a prescription?', answer: 'Many medications require a local prescription.' },
    ],
  },
  {
    path: 'about/our-29-month-montenegro-story',
    title: 'Our 29-month Montenegro relocation story: why we built Landing Pad',
    description: 'How moving to Montenegro in December 2023 cost us 29 months, €10,000+, and 21 professionals before we settled on our permaculture farm in May 2026.',
    faqs: [
      { question: 'Why did it take 29 months?', answer: 'We arrived with no local connections and worked through 21 professionals before the pieces fit.' },
      { question: 'What did it cost?', answer: 'Well over €10,000 in fees and avoidable mistakes.' },
      { question: 'What does conflict-free mean?', answer: 'Zero landlord or contractor kickbacks, with a fixed fee and only one client.' },
    ],
  },
  {
    path: 'guides/buying-a-car-and-driving-in-montenegro',
    title: 'Buying a car and driving in Montenegro as an expat (2026 guide)',
    description: 'Why a car is essential in Montenegro, used-car market pitfalls, court-appointed translators for vehicle transfers, winter rules, and parking realities.',
    faqs: [
      { question: 'Do I need a car?', answer: 'Public transport covers main corridors, but a car unlocks beaches, mountains, and rural homes.' },
      { question: 'Do I need a translator?', answer: 'Yes. A court-appointed sudski tumac certifies vehicle purchase contracts.' },
      { question: 'What about winter driving?', answer: 'Use winter tyres and a working heater in Kolašin and Durmitor.' },
    ],
  },
  {
    path: 'guides/moving-to-montenegro-with-family-and-pets',
    title: 'Moving to Montenegro with family, kids, and pets (2026 guide)',
    description: 'What families and pet owners need to know about relocating to Montenegro in 2026: safety, schooling options, pediatricians, and pet-friendly housing.',
    faqs: [
      { question: 'Is it safe for families?', answer: 'Street crime is low and the country is family friendly.' },
      { question: 'Which hub suits schooling?', answer: 'Podgorica and Tivat lead on clinics and schools, while Danilovgrad offers space.' },
      { question: 'Is pet-friendly housing hard to find?', answer: 'Yes. Get written approval in the notarized 12-month lease.' },
    ],
  },
  {
    path: 'guides/moving-to-montenegro-from-uk-us-eu',
    title: 'Moving to Montenegro from the UK, US, or EU: 2026 pre-flight guide',
    description: 'Entry rules, 90/180-day limits, FBI/DBS apostilles, and SEPA euro transfer prep for UK, US, EU, Canadian, and Australian citizens moving to Montenegro.',
    faqs: [
      { question: 'What is the visa-free limit?', answer: '90 days in any 180-day period for EU, UK, US, CA, AU, and CH citizens.' },
      { question: 'Which criminal record do I need?', answer: 'Home-country certificates such as FBI, ACRO, or DBS, under 6 months and apostilled.' },
      { question: 'What changed with SEPA?', answer: 'Euro transfers are faster and cheaper from October 2025.' },
    ],
  },
  {
    path: 'services/property-watch-and-maintenance',
    title: 'Montenegro Property Watch and home maintenance concierge (2026)',
    description: 'Monthly property inspections, photo reports, winter storm checks, and vetted repair coordination across Montenegro from €59/month.',
    faqs: [
      { question: 'What is included?', answer: 'Monthly inspections, freeze and humidity checks, and timestamped photo reports.' },
      { question: 'What does repair coordination cost?', answer: '€39 to €99 per job, with zero hidden markups.' },
      { question: 'Can you support absent owners?', answer: 'Yes. The service is built for second-home owners and travelling expats.' },
    ],
  },
  {
    path: 'resources/montenegro-expat-glossary',
    title: 'Montenegro expat glossary: Boravak, MUP, Bijeli Karton, and key terms',
    description: 'Plain-English definitions of essential Montenegrin relocation, rental, and legal terms: Boravak, MUP, Bijeli Karton, Izjava, List Nepokretnosti, DOO, and more.',
    faqs: [
      { question: 'What is boravak?', answer: 'A residence permit, with temporary and permanent forms.' },
      { question: 'What is Bijeli Karton?', answer: 'The White Card tourist registration slip.' },
      { question: 'Do I need a sudski tumac?', answer: 'Yes. Court-appointed translators are required for official documents.' },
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

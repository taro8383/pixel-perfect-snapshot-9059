import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout, type GuideFaq } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const LOCATIONS = [
  {
    title: 'Tivat and Kotor Bay',
    href: '/locations/tivat-kotor-bay-relocation' as const,
    airport: 'TIV 10 to 25 min, TGD 90 to 120 min',
    rent: '1BR €400 to €650, 2BR €600 to €900',
    description: 'Marina life, bay views, and the closest international airport, with winter humidity and parking to check.',
  },
  {
    title: 'Budva Riviera',
    href: '/locations/budva-riviera-relocation' as const,
    airport: 'TIV 30 to 45 min, TGD 60 to 80 min',
    rent: '1BR €350 to €600, 2BR €550 to €900',
    description: 'A lively coast with genuine year-round communities, if you avoid June 1st summer eviction clauses.',
  },
  {
    title: 'Podgorica',
    href: '/locations/podgorica-relocation' as const,
    airport: 'TGD 15 to 25 min, TIV 90 to 120 min',
    rent: '1BR €250 to €450, 2BR €400 to €700',
    description: 'The practical capital for healthcare, MUP, banks, broad fiber, and a lower monthly budget.',
  },
  {
    title: 'Kolašin',
    href: '/locations/kolasin-relocation' as const,
    airport: 'TGD about 65 min, TIV 120 to 150 min',
    rent: '1BR €250 to €400, 2BR €400 to €650',
    description: 'Mountain living for remote workers, with heating, insulation, and road access to verify.',
  },
  {
    title: 'Danilovgrad',
    href: '/locations/danilovgrad-relocation' as const,
    airport: 'TGD about 25 min, TIV 100 to 120 min',
    rent: '1BR and 2BR €250 to €650',
    description: 'Space, gardens, and quiet valley living within commuting distance of Podgorica.',
  },
  {
    title: 'Bar and Ulcinj',
    href: '/locations/bar-ulcinj-relocation' as const,
    airport: 'TGD 45 to 60 min, TIV 60 to 90 min',
    rent: '1BR €300 to €500, 2BR €450 to €750',
    description: 'Affordable year-round coast with port and rail access, plus hillside utility checks.',
  },
];

const FAQS: GuideFaq[] = [
  { question: 'Which part of Montenegro should I choose?', answer: 'Choose Tivat or Kotor Bay for marina amenities and airport access, Budva for a lively coast, Podgorica for practical year-round living, Kolašin for mountains, Danilovgrad for space, and Bar or Ulcinj for affordable coastal life.' },
  { question: 'Are these rent figures live quotes?', answer: 'No. They are indicative 2026 monthly ranges for a one-bedroom and two-bedroom. Furnishing, exact address, and season move the number more than the city name.' },
  { question: 'Do the location guides include lease advice?', answer: 'Yes. Each guide covers the local lease traps to watch for and links to our full renting and cost of living guides for the wider process.' },
];

export const Route = createFileRoute('/locations/')({
  head: () => ({
    meta: [
      { title: 'Montenegro relocation guides by location (2026) | Montenegro Landing Pad' },
      { name: 'description', content: 'Compare Tivat, Kotor, Budva, Podgorica, Kolašin, Danilovgrad, Bar, and Ulcinj with 2026 rent ranges, airport times, and local move advice.' },
      { property: 'og:title', content: 'Montenegro relocation guides by location (2026)' },
      { property: 'og:description', content: 'Rent ranges, airport access, and practical local advice for six Montenegrin hubs.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/locations` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: LocationsIndex,
});

function LocationsIndex() {
  return (
    <GuideLayout
      breadcrumb="Locations"
      eyebrow="Field notes"
      title="Montenegro relocation guides by location"
      summary="Six places, six different versions of a good life. Use these guides to compare airport time, indicative rent, and the local checks that matter before you commit. The coast rewards early planning, the capital rewards practicality, and the valley and mountains reward people who want space."
      faqs={FAQS}
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Quick rent and airport snapshots</h2>
        <table className="guide-table">
          <thead><tr><th>Hub</th><th>Airport access</th><th>Indicative monthly rent</th><th>Why people choose it</th></tr></thead>
          <tbody>
            {LOCATIONS.map(location => (
              <tr key={location.href}>
                <td><Link to={location.href}>{location.title}</Link></td>
                <td>{location.airport}</td>
                <td>{location.rent}</td>
                <td>{location.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Ranges are indicative for 2026, not live quotes. Confirm fiber, heating, and notarized lease terms at the exact address before you pay a deposit.</p>
      </section>

      <section>
        <h2>Read the full local guides</h2>
        <div className="guide-internal-links">
          {LOCATIONS.map(location => (
            <Link key={location.href} to={location.href}>
              <h3>{location.title}</h3>
              <p>{location.description}</p>
              <span className="whitespace-nowrap inline-flex items-center gap-1.5">Read the guide <ArrowRight size={13}/></span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Go deeper on the process</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides">All relocation guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

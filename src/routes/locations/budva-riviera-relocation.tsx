import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'How do I avoid a June 1st summer eviction in Budva?', answer: 'Get a written 12-month term with a fixed end date, and have the landlord sign and notarize it before you pay a deposit. If the contract stops in May or mentions summer handover, walk away.' },
  { question: 'Is Budva livable outside the tourist season?', answer: 'Yes. Becici and Przno are quiet from October to April, with empty beaches and easier parking. Services thin out slightly, but the basic shops and cafes stay open year-round.' },
  { question: 'How bad is traffic in July and August?', answer: 'The coastal road slows markedly and parking near the old town is scarce. Plan around peak hours, keep a parking arrangement in writing, and expect short local journeys to take longer in high summer.' },
];

export const Route = createFileRoute('/locations/budva-riviera-relocation')({
  head: () => ({
    meta: [
      { title: 'Moving to Budva Riviera: year-round living and rental guide (2026)' },
      { name: 'description', content: 'What to know before moving to Budva, Becici, or Przno in 2026. Securing 12-month leases without June 1st summer evictions, winter vs. summer traffic, and rent costs.' },
      { property: 'og:title', content: 'Moving to Budva Riviera: year-round living and rental guide (2026)' },
      { property: 'og:description', content: 'Twelve-month leases, seasonal traffic, and realistic rents on the Budva Riviera.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/budva-riviera-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/budva-riviera-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: BudvaGuide,
});

function BudvaGuide() {
  return (
    <GuideLayout
      breadcrumb="Budva Riviera"
      eyebrow="Location guide"
      title="Moving to the Budva Riviera"
      summary="Budva, Becici, and Przno offer a lively Adriatic base with good airport access and a genuine year-round community. Tivat Airport is 30 to 45 minutes away and Podgorica Airport is 60 to 80 minutes. Indicative rents are €350 to €600 for a one-bedroom and €550 to €900 for a two-bedroom. The main risk is a seasonal lease that ends on June 1st, followed by heavy summer traffic and scarce parking."
      faqs={FAQS}
      bookingHub="Budva Riviera"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Airport access and local rhythm</h2>
        <ul className="guide-checklist">
          <li>Tivat Airport, or TIV, is 30 to 45 minutes from most Riviera addresses.</li>
          <li>Podgorica Airport, or TGD, is 60 to 80 minutes by the main road.</li>
          <li>From October to April, beaches and streets are quiet and parking is far easier.</li>
          <li>In July and August, the coastal road slows and parking near Budva old town becomes scarce.</li>
        </ul>
      </section>

      <section>
        <h2>Securing a genuine 12-month contract</h2>
        <p>The Budva rental market is heavily shaped by tourism. Some owners advertise long-term lets that end in May so they can relet to summer guests at a premium. Ask for a written 12-month term, a named start and end date, and a landlord who will sign and notarize before any money changes hands. A clause that references summer handover or seasonal use should be treated as a deal breaker.</p>
        <ul className="guide-checklist">
          <li>One-bedroom rent typically falls between €350 and €600 per month.</li>
          <li>Two-bedroom rent typically falls between €550 and €900 per month.</li>
          <li>Confirm that utilities are billed separately, including EPCG electricity and Vodovod water.</li>
          <li>Photograph meters and apartment condition on move-in day.</li>
        </ul>
      </section>

      <section>
        <h2>Choosing between Budva, Becici, and Przno</h2>
        <table className="guide-table">
          <thead><tr><th>Area</th><th>Character</th><th>Trade-off</th></tr></thead>
          <tbody>
            <tr><td>Budva</td><td>Services, old town, and the liveliest winter scene</td><td>Busiest summers and tightest parking</td></tr>
            <tr><td>Becici</td><td>Long beach and a more residential feel</td><td>Fewer services in the deepest off-season</td></tr>
            <tr><td>Przno</td><td>Small bay, quiet, and close to Sveti Stefan</td><td>Limited rental stock and higher seasonal demand</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/locations">All location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

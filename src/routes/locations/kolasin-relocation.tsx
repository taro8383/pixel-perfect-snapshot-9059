import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'How do I get to Kolašin from the airports?', answer: 'Podgorica Airport, or TGD, is roughly 65 minutes away by the highway. Tivat Airport, or TIV, takes about 120 to 150 minutes, so most people flying into the north use Podgorica.' },
  { question: 'Is Kolašin a good base for remote work?', answer: 'Yes, if you value nature and quiet over nightlife. Apartments are affordable and the mountain setting is exceptional, but you should confirm year-round fiber and a reliable heating plan before you commit to winter.' },
  { question: 'What winter checks matter most?', answer: 'Check insulation, heating capacity, snow-ready road access, and whether fiber works through the winter. A cheap apartment with weak heating can become expensive and uncomfortable quickly.' },
];

export const Route = createFileRoute('/locations/kolasin-relocation')({
  head: () => ({
    meta: [
      { title: 'Moving to Kolasin: mountain living, rentals, and winter prep (2026)' },
      { name: 'description', content: 'Relocating to Kolasin, Montenegro in 2026. Highway access to Podgorica, €250 to €650 indicative rents, winter heating and insulation checks, and fiber internet.' },
      { property: 'og:title', content: 'Moving to Kolasin: mountain living, rentals, and winter prep (2026)' },
      { property: 'og:description', content: 'Mountain rents, winter heating checks, road access, and fiber for a northern base.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/kolasin-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/kolasin-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: KolasinGuide,
});

function KolasinGuide() {
  return (
    <GuideLayout
      breadcrumb="Kolašin"
      eyebrow="Location guide"
      title="Moving to Kolašin"
      summary="Kolašin suits remote workers and nature lovers who want mountain trails, clean air, and low rents. Podgorica Airport is roughly 65 minutes away via the highway, while Tivat Airport takes 120 to 150 minutes. Indicative rents are €250 to €400 for a one-bedroom and €400 to €650 for a two-bedroom. The critical checks are insulation, heating capacity, snow-ready road access, and year-round fiber."
      faqs={FAQS}
      bookingHub="Kolašin & Danilovgrad"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Access to the north</h2>
        <ul className="guide-checklist">
          <li>Podgorica Airport, or TGD, is about 65 minutes from Kolašin via the main highway.</li>
          <li>Tivat Airport, or TIV, takes 120 to 150 minutes, so plan a longer transfer.</li>
          <li>A car is useful for groceries, trailheads, and winter conditions.</li>
          <li>Confirm that your building’s access road is cleared and usable in snow.</li>
        </ul>
      </section>

      <section>
        <h2>Why people choose the mountains</h2>
        <p>Kolašin offers a different pace from the coast. Remote workers come for quiet, short walks into the forest, and rents that stretch further. The town is small, so social life is slower and services are fewer. That trade is attractive if you value space and nature, and frustrating if you need constant cafes and international amenities.</p>
      </section>

      <section>
        <h2>Rent and winter readiness</h2>
        <ul className="guide-checklist">
          <li>Indicative one-bedroom rent is €250 to €400 per month, and two-bedroom rent is €400 to €650.</li>
          <li>Ask about wall and roof insulation, window quality, and any history of damp.</li>
          <li>Confirm heating capacity and fuel type, whether pellet, wood, or electric.</li>
          <li>Check that fiber internet is available and works through the winter.</li>
          <li>Get a written 12-month term that a landlord will notarize for MUP residency.</li>
        </ul>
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

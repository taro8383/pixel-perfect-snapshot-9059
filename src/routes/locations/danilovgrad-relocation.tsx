import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Is Danilovgrad close enough to Podgorica for daily commuting?', answer: 'Yes. The valley is about 25 minutes from Podgorica Airport and central Podgorica by car, which makes it practical for commuting while offering much more space and lower rents.' },
  { question: 'Can I keep pets or start a small garden?', answer: 'That is one of the main reasons people choose Danilovgrad. Houses with gardens are more common here than in coastal towns or city apartments, and the valley suits pet owners and homesteaders.' },
  { question: 'What utilities should I check in a rural home?', answer: 'Confirm fiber or mobile broadband coverage at the exact address, how water is supplied, and whether the electrical system supports your planned usage. Ask for recent bills before you move in.' },
];

export const Route = createFileRoute('/locations/danilovgrad-relocation')({
  head: () => ({
    meta: [
      { title: 'Living in Danilovgrad: family homes, space, and Podgorica access (2026)' },
      { name: 'description', content: 'Moving to Danilovgrad, Montenegro in 2026. Quiet valley living 25 minutes from Podgorica, houses with gardens, lower rents (€250 to €650), and utility checks.' },
      { property: 'og:title', content: 'Living in Danilovgrad: family homes, space, and Podgorica access (2026)' },
      { property: 'og:description', content: 'Space, gardens, lower rents, and practical utility checks in the Podgorica valley.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/danilovgrad-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/danilovgrad-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: DanilovgradGuide,
});

function DanilovgradGuide() {
  return (
    <GuideLayout
      breadcrumb="Danilovgrad"
      eyebrow="Location guide"
      title="Living in Danilovgrad"
      summary="Danilovgrad gives families, pet owners, and homesteaders room to breathe without coastal price inflation. Podgorica Airport is about 25 minutes away, and Tivat Airport takes 100 to 120 minutes. Indicative rents run €250 to €650 per month for one and two-bedroom homes, with gardens more common than on the coast. The checks that matter are rural fiber or mobile broadband, water supply, and electricity capacity."
      faqs={FAQS}
      bookingHub="Kolašin & Danilovgrad"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Access and airport transfers</h2>
        <ul className="guide-checklist">
          <li>Podgorica Airport, or TGD, is roughly 25 minutes from the valley.</li>
          <li>Tivat Airport, or TIV, takes 100 to 120 minutes depending on traffic.</li>
          <li>A car is the practical default, especially for families and evening arrivals.</li>
          <li>The road into Podgorica makes daily commuting realistic.</li>
        </ul>
      </section>

      <section>
        <h2>Why the valley appeals to families</h2>
        <p>Danilovgrad trades coastal buzz for space, gardens, and quieter streets. Houses with outdoor areas are easier to find here, and monthly rents stay clear of summer tourist markups. Pet owners and people who want a small plot find more options than in Tivat or Budva. The compromise is fewer cafes, fewer international services, and a shorter list of rental listings.</p>
      </section>

      <section>
        <h2>Rent and property checks</h2>
        <ul className="guide-checklist">
          <li>Indicative rents run €250 to €650 per month for one and two-bedroom homes.</li>
          <li>Confirm fiber or reliable mobile broadband at the exact address before signing.</li>
          <li>Ask how water is supplied and whether there are seasonal restrictions.</li>
          <li>Check that the electrical system supports heating, air conditioning, and your work setup.</li>
          <li>Get a written 12-month term that can be notarized for MUP residency.</li>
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

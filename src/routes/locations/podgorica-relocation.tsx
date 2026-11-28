import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Why choose Podgorica over the coast?', answer: 'Podgorica is cheaper, flatter, and easier to navigate year-round. It has the country’s best access to private healthcare, government offices, banks, and the main highway, which shortens most errands.' },
  { question: 'Which Podgorica neighbourhood suits newcomers?', answer: 'City Kvart is convenient for cafes and shops, Preko Morace suits families, Gorica C offers central apartments, and Zabjelo tends to be better value with more space.' },
  { question: 'How hot does Podgorica get in summer?', answer: 'Summers are genuinely hot, often well above 30°C. Confirm that air conditioning is installed and working before you sign, and ask about electricity costs in peak months.' },
];

export const Route = createFileRoute('/locations/podgorica-relocation')({
  head: () => ({
    meta: [
      { title: 'Moving to Podgorica: practical capital living and rental guide (2026)' },
      { name: 'description', content: 'Why remote workers and families choose Podgorica in 2026. €250 to €700 rents, TGD airport proximity, broad urban fiber, private healthcare, and central highway access.' },
      { property: 'og:title', content: 'Moving to Podgorica: practical capital living and rental guide (2026)' },
      { property: 'og:description', content: 'Capital living, rents, healthcare access, and fiber for a practical year-round base.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/podgorica-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/podgorica-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: PodgoricaGuide,
});

function PodgoricaGuide() {
  return (
    <GuideLayout
      breadcrumb="Podgorica"
      eyebrow="Location guide"
      title="Moving to Podgorica"
      summary="Podgorica is Montenegro’s most practical year-round base. Podgorica Airport is 15 to 25 minutes away, while Tivat Airport takes 90 to 120 minutes. Indicative rents are €250 to €450 for a one-bedroom and €400 to €700 for a two-bedroom, well below coastal levels. The capital also offers the widest urban fiber coverage, the strongest private healthcare, and the easiest access to MUP and banks. The main adjustment is summer heat."
      faqs={FAQS}
      bookingHub="Podgorica"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Airport and highway access</h2>
        <ul className="guide-checklist">
          <li>Podgorica Airport, or TGD, is 15 to 25 minutes from most city neighbourhoods.</li>
          <li>Tivat Airport, or TIV, takes 90 to 120 minutes, so allow extra time for coastal traffic.</li>
          <li>The central highway links Podgorica to the coast, the north, and the Danilovgrad valley.</li>
          <li>Daily errands are shorter here than anywhere else in the country.</li>
        </ul>
      </section>

      <section>
        <h2>Neighbourhoods that work for newcomers</h2>
        <table className="guide-table">
          <thead><tr><th>Area</th><th>Character</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>City Kvart</td><td>Cafes, shops, and walkable services</td><td>Solo remote workers</td></tr>
            <tr><td>Preko Morace</td><td>Residential streets and family apartments</td><td>Families and longer leases</td></tr>
            <tr><td>Gorica C</td><td>Central location with older stock</td><td>Access to offices and transport</td></tr>
            <tr><td>Zabjelo</td><td>More space for the same budget</td><td>Value-focused renters</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Healthcare, MUP, and banking</h2>
        <p>The capital concentrates private clinics, specialist practices, government offices, and bank branches in one compact city. That matters when you are queueing at MUP, collecting documents, or arranging a notarized lease. Most urban buildings have good fiber availability, although installation lead times vary by address. Ask for the provider and expected connection date before you sign.</p>
      </section>

      <section>
        <h2>Rent and summer readiness</h2>
        <ul className="guide-checklist">
          <li>Indicative one-bedroom rent is €250 to €450 per month, and two-bedroom rent is €400 to €700.</li>
          <li>Check that air conditioning is installed and serviced before the summer months.</li>
          <li>Ask how EPCG electricity bills change in July and August.</li>
          <li>Get a written 12-month term that can be notarized for residency.</li>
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

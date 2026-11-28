import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Is Tivat or Kotor better for year-round living?', answer: 'Tivat offers marina amenities, an international airport 10 to 25 minutes away, and newer apartment stock. Kotor offers old-town character and dramatically cheaper rents in areas such as Dobrota and Perast, but parking and winter humidity need careful checking.' },
  { question: 'Do I need a car in Tivat or Kotor?', answer: 'Tivat is walkable around the marina and Seljanovo. Kotor old town is pedestrian, and parking is tight, so a car helps for groceries and mountain access. Confirm a dedicated parking space in writing before you sign.' },
  { question: 'Is fiber internet reliable in stone buildings?', answer: 'Coverage is good at the street level but older stone buildings in Kotor and Perast can block or delay installation. Ask the landlord for the current provider, the installed speed, and written confirmation that fiber reaches your exact apartment.' },
];

export const Route = createFileRoute('/locations/tivat-kotor-bay-relocation')({
  head: () => ({
    meta: [
      { title: 'Moving to Tivat and Kotor Bay: 2026 expat relocation guide' },
      { name: 'description', content: 'Relocating to Tivat, Porto Montenegro, Kotor, or Perast in 2026. Airport transfers, realistic €400 to €900 rents, fiber internet, and avoiding coastal lease traps.' },
      { property: 'og:title', content: 'Moving to Tivat and Kotor Bay: 2026 expat relocation guide' },
      { property: 'og:description', content: 'Airport access, neighbourhoods, rents, and lease checks for Tivat and Kotor Bay.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/tivat-kotor-bay-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/tivat-kotor-bay-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: TivatKotorGuide,
});

function TivatKotorGuide() {
  return (
    <GuideLayout
      breadcrumb="Tivat and Kotor Bay"
      eyebrow="Location guide"
      title="Moving to Tivat and Kotor Bay"
      summary="Tivat and Kotor Bay suit newcomers who want the coast, an international airport, and a established expat network. Tivat Airport is 10 to 25 minutes away, while Podgorica Airport takes 90 to 120 minutes. Indicative rents run €400 to €650 for a one-bedroom and €600 to €900 for a two-bedroom, with marina addresses higher. The trade-offs are winter humidity, tight parking, and fiber that needs checking in older stone buildings."
      faqs={FAQS}
      bookingHub="Tivat & Kotor Bay"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Getting here and getting around</h2>
        <ul className="guide-checklist">
          <li>Tivat Airport, or TIV, sits 10 to 25 minutes from most bay addresses by car.</li>
          <li>Podgorica Airport, or TGD, takes 90 to 120 minutes depending on traffic and the route via the bay.</li>
          <li>Arrange a pickup for late flights, since local taxi supply thins out after midnight.</li>
          <li>Confirm parking in writing. Kotor old town is pedestrian and nearby spaces are limited.</li>
        </ul>
      </section>

      <section>
        <h2>Neighbourhoods worth knowing</h2>
        <table className="guide-table">
          <thead><tr><th>Area</th><th>Character</th><th>Best for</th></tr></thead>
          <tbody>
            <tr><td>Seljanovo</td><td>Residential, close to Tivat Airport and daily shops</td><td>Practical year-round living</td></tr>
            <tr><td>Donja Lastva</td><td>Quiet waterfront with a village feel</td><td>Couples who want calm near Tivat</td></tr>
            <tr><td>Porto Montenegro</td><td>Marina lifestyle, restaurants, and premium rents</td><td>Boat owners and luxury renters</td></tr>
            <tr><td>Dobrota</td><td>Bay-front living just outside Kotor old town</td><td>Better value with bay views</td></tr>
            <tr><td>Perast</td><td>Small historic settlement with limited stock</td><td>Buyers seeking character and quiet</td></tr>
          </tbody>
        </table>
        <p>Marina addresses in Porto Montenegro sit above the indicative range. Dobrota and Perast can deliver more space for the same budget, with fewer modern conveniences.</p>
      </section>

      <section>
        <h2>Rent and lease checks</h2>
        <ul className="guide-checklist">
          <li>Indicative one-bedroom rent is €400 to €650 per month, and two-bedroom rent is €600 to €900.</li>
          <li>Insist on a written 12-month term that a landlord will sign and notarize for MUP residency.</li>
          <li>Reject winter-only arrangements that hand the apartment to summer guests from June 1st.</li>
          <li>Ask whether the building has a dedicated parking space and whether it is included in rent.</li>
        </ul>
      </section>

      <section>
        <h2>Winter humidity, parking, and fiber</h2>
        <p>Bay apartments near the water can feel damp in winter, especially in older stone buildings with weak ventilation. Ask about dehumidification, heating type, and recent damp repairs before you commit. Parking is the second practical constraint, so view the building at a busy hour. Fiber coverage is broad, but historic stone walls can complicate installation. Get the provider, speed, and installation date in writing.</p>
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

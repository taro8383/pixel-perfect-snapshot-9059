import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Are utilities included in Montenegrin rent?', answer: 'Usually not. Most long-term leases bill electricity through EPCG or CEDIS, water through Vodovod, garbage through Komunalno, and internet separately. Confirm the arrangement in writing before you pay a deposit.' },
  { question: 'How do I check if fiber reaches my apartment?', answer: 'Ask for the exact street address and unit, then check coverage with Crnogorski Telekom, ONE, and m:tel. Confirm whether the line is optical fiber or slower coax cable, and get the expected installation date in writing.' },
  { question: 'What can I do about rural power cuts?', answer: 'Use a UPS for your router, laptop, and fridge in rural or southern areas. Keep a charged power bank and confirm whether the landlord has a backup arrangement for water pumps.' },
];

export const Route = createFileRoute('/guides/montenegro-utilities-epcg-water-internet')({
  head: () => ({
    meta: [
      { title: 'Setting up utilities and fiber internet in Montenegro (2026 guide)' },
      { name: 'description', content: 'How electricity (EPCG/CEDIS), water (Vodovod), garbage (Komunalno), and fiber internet (Telekom, ONE, m:tel) work for long-term renters in Montenegro.' },
      { property: 'og:title', content: 'Setting up utilities and fiber internet in Montenegro (2026 guide)' },
      { property: 'og:description', content: 'Electricity, water, garbage, and fiber setup checks for long-term renters.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/montenegro-utilities-epcg-water-internet` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/montenegro-utilities-epcg-water-internet` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: UtilitiesGuide,
});

function UtilitiesGuide() {
  return (
    <GuideLayout
      breadcrumb="Utilities and fiber"
      eyebrow="Settling in"
      title="Setting up utilities and fiber internet"
      summary="Utilities in Montenegro are almost always billed separately from rent. Electricity runs through EPCG and CEDIS, water through Vodovod, garbage through Komunalno, and internet through providers such as Crnogorski Telekom, ONE, and m:tel. Verify that the address has optical fiber rather than slower coax cable, photograph the electricity and water meters on move-in day, and plan for winter heating costs in uninsulated coastal flats. Rural and southern properties benefit from a UPS backup."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Who bills what</h2>
        <table className="guide-table">
          <thead><tr><th>Service</th><th>Provider</th><th>What to check</th></tr></thead>
          <tbody>
            <tr><td>Electricity</td><td>EPCG and CEDIS</td><td>Meter reading, account name, and peak winter usage</td></tr>
            <tr><td>Water</td><td>Vodovod</td><td>Meter reading and any local supply restrictions</td></tr>
            <tr><td>Garbage</td><td>Komunalno</td><td>Whether it is in rent or billed separately</td></tr>
            <tr><td>Internet</td><td>Crnogorski Telekom, ONE, m:tel</td><td>Optical fiber versus coax and installation lead time</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Confirm fiber at the exact address</h2>
        <p>City-wide coverage maps can be misleading. Ask the landlord for the provider and the installed speed, then check the exact building with all three carriers. Old stone buildings in historic areas may only support coax cable or a longer install. Get the technology, expected speed, and installation date in writing before you commit.</p>
      </section>

      <section>
        <h2>Move-in day and winter costs</h2>
        <ul className="guide-checklist">
          <li>Photograph the EPCG electricity meter and the Vodovod water meter with a visible date.</li>
          <li>Ask for recent bills so you know the seasonal range.</li>
          <li>In uninsulated coastal flats, electric heating can spike winter bills far above summer estimates.</li>
          <li>Confirm the heating type and ask about damp or ventilation problems.</li>
        </ul>
      </section>

      <section>
        <h2>Backup power in rural and southern areas</h2>
        <p>Brief outages are more common outside the main cities. A small UPS keeps your router, laptop, and fridge running long enough to protect work and food. For hillside properties, ask whether water pumps depend on electricity and whether the landlord has a backup plan.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-sim-esim-and-local-apps">SIM cards and local apps <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

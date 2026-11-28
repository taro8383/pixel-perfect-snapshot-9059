import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Is Montenegro safe for families?', answer: 'Street crime is low and many families find the country welcoming. Everyday caution still applies, especially in crowded tourist areas in summer, but the overall environment is calm.' },
  { question: 'Which hub suits schooling and pediatric care?', answer: 'Podgorica offers the widest choice of services, and Tivat has strong private clinics and an international community. Danilovgrad suits families who want gardens and space with a short commute to Podgorica.' },
  { question: 'Is it hard to rent with pets?', answer: 'It can be. Many coastal landlords restrict pets, especially for summer lets. Start with a written 12-month lease, ask about pets before viewing, and get approval in the notarized contract.' },
];

export const Route = createFileRoute('/guides/moving-to-montenegro-with-family-and-pets')({
  head: () => ({
    meta: [
      { title: 'Moving to Montenegro with family, kids, and pets (2026 guide)' },
      { name: 'description', content: 'What families and pet owners need to know about relocating to Montenegro in 2026: safety, schooling options, pediatricians, and pet-friendly housing.' },
      { property: 'og:title', content: 'Moving to Montenegro with family, kids, and pets (2026 guide)' },
      { property: 'og:description', content: 'Safety, schooling, pediatricians, family paperwork, and genuinely pet-friendly housing.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/moving-to-montenegro-with-family-and-pets` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/moving-to-montenegro-with-family-and-pets` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: FamilyGuide,
});

function FamilyGuide() {
  return (
    <GuideLayout
      breadcrumb="Family and pets"
      eyebrow="Moving together"
      title="Moving to Montenegro with family and pets"
      summary="Montenegro is a safe, family-friendly country with low street crime and a relaxed pace. Podgorica and Tivat are the strongest hubs for schooling and private pediatric care, while Danilovgrad offers gardens and space near the capital. Family reunification residency needs apostilled birth and marriage certificates, and genuinely pet-friendly 12-month rentals need to be confirmed in writing. Our Executive & Family tier coordinates school and pediatrician introductions."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Safety and everyday life</h2>
        <p>Low street crime and a strong community feel make Montenegro attractive for families. Children grow up around the sea and the mountains, and daily routines are relaxed. Normal caution still applies in busy summer areas, but the environment is far calmer than most large European cities.</p>
      </section>

      <section>
        <h2>Choosing the right hub</h2>
        <table className="guide-table">
          <thead><tr><th>Hub</th><th>Strength for families</th><th>Trade-off</th></tr></thead>
          <tbody>
            <tr><td>Podgorica</td><td>Widest choice of clinics and services</td><td>Hot summers and less coastal lifestyle</td></tr>
            <tr><td>Tivat</td><td>Private clinics, international community, airport access</td><td>Higher rent near the marina</td></tr>
            <tr><td>Danilovgrad</td><td>Gardens, space, and pet-friendly homes</td><td>Fewer services than the capital</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Family paperwork</h2>
        <ul className="guide-checklist">
          <li>Apostilled birth certificates for children under 18.</li>
          <li>Apostilled marriage certificate where relevant.</li>
          <li>Court-appointed translations of family documents for MUP filings.</li>
          <li>Passport copies and proof of address for each family member.</li>
        </ul>
      </section>

      <section>
        <h2>Pet-friendly housing and support</h2>
        <p>Ask about pets before you view a property, and get written approval in the notarized 12-month lease. Coastal summer rentals are the least flexible. Our Executive & Family tier adds school and pediatrician introductions, car coordination, full utility handover, and 90 days of priority WhatsApp concierge support.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/locations/danilovgrad-relocation">Danilovgrad location guide <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-private-healthcare-and-insurance">Healthcare and insurance <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

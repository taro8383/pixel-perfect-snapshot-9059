import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Who registers me for the White Card?', answer: 'Licensed hotels and registered hosts normally file Bijeli Karton for you within 12 hours of check-in. If you are staying in an unregistered private setup, you must register yourself within 24 hours at the local tourist organisation or police station.' },
  { question: 'How much is the Montenegrin tourist tax?', answer: 'Municipal tourist tax is roughly €1 per adult per night. The exact rate is set locally, so confirm the current figure with your accommodation provider or the local tourist organisation.' },
  { question: 'Can I skip the White Card if I am applying for residency?', answer: 'No. Keep the stamped slip. It records your legal address and is part of the paper trail used in MUP residence permit filings.' },
];

export const Route = createFileRoute('/guides/white-card-bijeli-karton-registration')({
  head: () => ({
    meta: [
      { title: 'Montenegro White Card (Bijeli Karton) 24-hour registration guide (2026)' },
      { name: 'description', content: "How Montenegro's 24-hour White Card (Bijeli Karton) tourist registration works in 2026, municipal tourist tax costs, and how to avoid €60 to €600 border exit fines." },
      { property: 'og:title', content: 'Montenegro White Card (Bijeli Karton) 24-hour registration guide (2026)' },
      { property: 'og:description', content: 'The 24-hour rule, tourist tax, and the stamped slip you need for MUP filings.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/white-card-bijeli-karton-registration` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/white-card-bijeli-karton-registration` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: WhiteCardGuide,
});

function WhiteCardGuide() {
  return (
    <GuideLayout
      breadcrumb="White Card registration"
      eyebrow="Arrival basics"
      title="Montenegro White Card registration in 24 hours"
      summary="Bijeli Karton is Montenegro’s tourist registration slip. Licensed hotels and hosts register guests within 12 hours of check-in. If you stay in an unregistered private setup, you must register yourself within 24 hours at the local tourist organisation or police station. The municipal tourist tax is about €1 per adult per night, and missing the registration can bring a €60 to €600 border exit fine. Keep the stamped slip because it supports your MUP residence permit filing."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>The 24-hour rule in practice</h2>
        <ul className="guide-checklist">
          <li>A licensed hotel or registered host normally files the registration for you within 12 hours.</li>
          <li>In an unregistered private apartment, you are responsible for registering within 24 hours.</li>
          <li>Registration happens at the local tourist organisation or a police station.</li>
          <li>Bring your passport and the address of where you are staying.</li>
        </ul>
        <p>Do not assume a handshake arrangement counts as registration. Ask your host to show you the filed slip or give you the documents you need to file it yourself.</p>
      </section>

      <section>
        <h2>What it costs and what it prevents</h2>
        <p>Municipal tourist tax is roughly €1 per adult per night, with the exact rate set locally. The bigger risk is the border exit fine of €60 to €600 if no registration exists for your stay. A few minutes of paperwork at arrival protects both your budget and your departure.</p>
      </section>

      <section>
        <h2>Why the slip matters for residency</h2>
        <p>The stamped White Card records your legal address during the first nights in the country. That address becomes part of the paper trail for MUP residence permit filings, alongside your notarized lease and apostilled documents. Keep the original slip with your passport copies and scanned backups.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

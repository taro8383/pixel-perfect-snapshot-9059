import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Can I open a resident bank account before I get residency?', answer: 'Usually no. Major Montenegrin banks typically require a valid residence permit, called boravak, for resident accounts. Non-resident applications are possible but require an in-person visit and strict source-of-funds documentation.' },
  { question: 'What changed with SEPA in 2026?', answer: 'Montenegro became operationally SEPA-compliant in October 2025, so euro transfers are faster and cheaper. Banks still apply their own compliance checks, so a permit and clean source-of-funds paperwork remain essential.' },
  { question: 'Do I need a Montenegrin bank account to buy property?', answer: 'From May 12, 2026, property purchases of €10,000 or more must pass through a Montenegrin bank account. Confirm the final documentary requirements with your bank and a licensed Montenegrin attorney before signing.' },
];

export const Route = createFileRoute('/guides/bank-account-and-residency-catch-22')({
  head: () => ({
    meta: [
      { title: 'Opening a bank account in Montenegro as a foreigner (2026 SEPA guide)' },
      { name: 'description', content: 'How to solve the Montenegro bank account and residence permit Catch-22 in 2026, including SEPA euro transfers, May 2026 property payment rules, and required documents.' },
      { property: 'og:title', content: 'Opening a bank account in Montenegro as a foreigner (2026 SEPA guide)' },
      { property: 'og:description', content: 'Solve the residence permit and bank account Catch-22 with the 2026 SEPA timeline and document checklist.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/bank-account-and-residency-catch-22` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/bank-account-and-residency-catch-22` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: BankingGuide,
});

function BankingGuide() {
  return (
    <GuideLayout
      breadcrumb="Banking and residency"
      eyebrow="Banking"
      title="Opening a bank account in Montenegro as a foreigner"
      summary="Most Montenegrin banks require a valid residence permit, called boravak, before opening a resident account. Non-resident applications still require an in-person visit and strict source-of-funds checks. The practical fix is to sequence your arrival so bridge accommodation, White Card registration, lease notarization, and MUP filing happen before you sit down with a bank manager."
      faqs={FAQS}
    >
      <section>
        <h2>The 2026 updates that matter</h2>
        <ul className="guide-checklist">
          <li>Montenegro became operationally SEPA-compliant in October 2025, making euro transfers faster and cheaper across the region.</li>
          <li>From May 12, 2026, property purchases of €10,000 or more must pass through a Montenegrin bank account.</li>
          <li>CKB, NLB, Erste, Hipotekarna, and Addiko typically ask for a residence permit for resident accounts, plus proof of income and source of funds.</li>
        </ul>
        <p>Lower transfer fees do not remove compliance checks. Banks still want a clean paper trail, and that trail is much easier to assemble once you have a permit and a notarized local address.</p>
      </section>

      <section>
        <h2>The sequence that breaks the Catch-22</h2>
        <ol>
          <li>Book a bridge stay so you have a legal address from day one.</li>
          <li>Complete your 24-hour Bijeli Karton, or White Card, registration.</li>
          <li>Sign and notarize a 12-month lease that a landlord agrees to register for MUP.</li>
          <li>Have your licensed attorney file the residency application and receive the permit.</li>
          <li>Open the resident bank account with permit, passport, lease, and source-of-funds documents.</li>
        </ol>
      </section>

      <section>
        <h2>Documents to prepare before you fly</h2>
        <ul className="guide-checklist">
          <li>Valid passport and recent criminal record certificate, under 6 months old.</li>
          <li>Apostilled marriage or birth certificates where relevant.</li>
          <li>Court-appointed Montenegrin or Serbian translations.</li>
          <li>Proof of funds and income history that matches your application.</li>
          <li>A notarized lease that meets MUP requirements.</li>
        </ul>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm <ArrowRight size={13}/></Link>
          <Link to="/guides">All Montenegro guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

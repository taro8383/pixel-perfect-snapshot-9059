import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'How long does a Montenegrin residence permit take?', answer: 'Typical MUP processing is 30 to 40 days once the file is complete. Missing apostilles, translations, or lease notarization are the most common causes of delay. Permits usually require annual renewal.' },
  { question: 'What is the property threshold for residency?', answer: 'The commonly applied threshold is a residential property with a tax-assessed value of at least €150,000. Confirm the current assessment with a licensed Montenegrin attorney before relying on it for an application.' },
  { question: 'Is the digital nomad permit still available?', answer: 'The transition window for the digital nomad permit ends at the end of 2026. If you are considering that route, confirm timing and eligibility with MUP and a licensed attorney well before your intended move.' },
];

export const Route = createFileRoute('/guides/montenegro-residency-routes-2026-2027')({
  head: () => ({
    meta: [
      { title: 'Montenegro residence permit routes for 2026 and 2027' },
      { name: 'description', content: 'Compare Montenegro temporary residency routes: DOO company formation, €150,000+ property ownership, employment, and digital nomad updates for 2026 and 2027.' },
      { property: 'og:title', content: 'Montenegro residence permit routes for 2026 and 2027' },
      { property: 'og:description', content: 'Compare company formation, property ownership, employment, and family reunification routes with MUP timelines.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/montenegro-residency-routes-2026-2027` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/montenegro-residency-routes-2026-2027` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: ResidencyRoutesGuide,
});

function ResidencyRoutesGuide() {
  return (
    <GuideLayout
      breadcrumb="Residency routes"
      eyebrow="Residency"
      title="Montenegro residence permit routes for 2026 and 2027"
      summary="EU, UK, US, CA, AU, and CH citizens can stay visa-free for 90 days in any 180-day period, but longer stays require a route to temporary residency. The Foreigners Act updates effective January 17, 2026 changed the filing landscape, and the digital nomad permit transition window closes at the end of 2026. The four practical paths below all run through MUP with 30 to 40 day processing and annual renewals."
      faqs={FAQS}
    >
      <section>
        <h2>The four main pathways</h2>
        <table className="guide-table">
          <thead><tr><th>Route</th><th>What it requires</th><th>Best for</th><th>Timing</th></tr></thead>
          <tbody>
            <tr><td>Company or DOO formation</td><td>Registered company, local address, and compliant filings</td><td>Founders and remote business owners</td><td>30 to 40 days, annual renewal</td></tr>
            <tr><td>Property ownership</td><td>Residential property with tax-assessed value of at least €150,000</td><td>Buyers ready to commit to Montenegro</td><td>30 to 40 days, annual renewal</td></tr>
            <tr><td>Local employment</td><td>Registered employment with a Montenegrin employer</td><td>Relocators with a local job offer</td><td>30 to 40 days, annual renewal</td></tr>
            <tr><td>Family reunification</td><td>Eligible family relationship and sponsor documentation</td><td>Families moving together</td><td>30 to 40 days, annual renewal</td></tr>
          </tbody>
        </table>
        <p>The digital nomad permit remains a transition option through the end of 2026. Because the rules are moving, treat it as time-sensitive and confirm eligibility before making commitments.</p>
      </section>

      <section>
        <h2>Pre-flight apostille checklist</h2>
        <ul className="guide-checklist">
          <li>Recent criminal record certificate, under 6 months old.</li>
          <li>Marriage and birth certificates, apostilled where required.</li>
          <li>Court-appointed Montenegrin or Serbian translations completed locally.</li>
          <li>Passport copies and proof of address for every applicant.</li>
          <li>A notarized lease that matches MUP expectations.</li>
        </ul>
      </section>

      <section>
        <h2>Confirm the filing with a professional</h2>
        <p>This guide explains practical route selection and timing. It is not legal advice. Final filings, document acceptability, and the current Foreigners Act interpretation should always be confirmed with a licensed Montenegrin attorney before you submit to MUP.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm <ArrowRight size={13}/></Link>
          <Link to="/guides">All Montenegro guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

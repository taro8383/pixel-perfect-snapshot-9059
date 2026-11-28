import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'How long can I stay without a permit?', answer: 'EU, UK, US, Canadian, Australian, and Swiss citizens can enter visa-free for 90 days in any 180-day period. Longer stays require a route to temporary residency.' },
  { question: 'Which criminal record certificate do I need?', answer: 'Use your home-country certificate, such as FBI, ACRO, or DBS, issued within the last 6 months, and apostille it before you fly.' },
  { question: 'Can I send euros from the UK or EU after SEPA?', answer: 'Montenegro became operationally SEPA-compliant in October 2025, so euro transfers are faster and cheaper. Bank compliance checks still apply, so keep a clean source-of-funds trail.' },
];

export const Route = createFileRoute('/guides/moving-to-montenegro-from-uk-us-eu')({
  head: () => ({
    meta: [
      { title: 'Moving to Montenegro from the UK, US, or EU: 2026 pre-flight guide' },
      { name: 'description', content: 'Entry rules, 90/180-day limits, FBI/DBS apostilles, and SEPA euro transfer prep for UK, US, EU, Canadian, and Australian citizens moving to Montenegro.' },
      { property: 'og:title', content: 'Moving to Montenegro from the UK, US, or EU: 2026 pre-flight guide' },
      { property: 'og:description', content: 'Visa-free limits, apostilled criminal records, SEPA transfers, and property payment rules.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/moving-to-montenegro-from-uk-us-eu` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/moving-to-montenegro-from-uk-us-eu` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: InternationalGuide,
});

function InternationalGuide() {
  return (
    <GuideLayout
      breadcrumb="From UK, US or EU"
      eyebrow="Before you fly"
      title="Moving to Montenegro from the UK, US, or EU"
      summary="EU, UK, US, Canadian, Australian, and Swiss citizens can enter Montenegro visa-free for 90 days in any 180-day period. Before boarding, apostille a home-country criminal record certificate issued within the last 6 months, such as FBI, ACRO, or DBS. Montenegro’s October 2025 SEPA integration makes euro transfers faster and cheaper, and from May 12, 2026 property purchases of €10,000 or more must pass through a Montenegrin bank account."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Entry limits and timing</h2>
        <p>The 90/180-day rule applies to EU, UK, US, CA, AU, and CH passport holders. Count your days carefully if you have already travelled in the Schengen area or elsewhere in the region. If you plan to stay longer, start the residency sequence early rather than assuming you can extend on the ground.</p>
      </section>

      <section>
        <h2>Criminal records to apostille</h2>
        <ul className="guide-checklist">
          <li>FBI background check for US citizens.</li>
          <li>ACRO or DBS certificate for UK citizens.</li>
          <li>Equivalent home-country criminal record certificates for EU and other passport holders.</li>
          <li>Issued within the last 6 months and apostilled before departure.</li>
          <li>Court-appointed Montenegrin translations arranged after arrival.</li>
        </ul>
      </section>

      <section>
        <h2>Money and property rules</h2>
        <table className="guide-table">
          <thead><tr><th>Change</th><th>What it means</th><th>Practical step</th></tr></thead>
          <tbody>
            <tr><td>SEPA from October 2025</td><td>Faster and cheaper euro transfers from EU and UK accounts</td><td>Keep source-of-funds documents ready</td></tr>
            <tr><td>May 12, 2026 property rule</td><td>Purchases of €10,000 or more must pass through a Montenegrin bank account</td><td>Open the right account before signing</td></tr>
            <tr><td>Bank compliance</td><td>Residency permit usually required for resident accounts</td><td>Sequence lease, MUP, and permit first</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/apostilles-and-court-translators-montenegro">Apostilles and court translators <ArrowRight size={13}/></Link>
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

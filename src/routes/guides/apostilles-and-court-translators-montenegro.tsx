import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Which documents need an apostille before I fly?', answer: 'Prepare a criminal record certificate issued within the last 6 months, your marriage certificate if applicable, and birth certificates for children under 18. Confirm the exact list with your attorney because MUP and local registries can ask for more.' },
  { question: 'Can I use a friend to translate official documents?', answer: 'No. Foreign nationals must use a court-appointed Montenegrin translator, known as a sudski tumac, for official contracts, property deeds, vehicle purchases, and MUP filings.' },
  { question: 'What should I budget for translation?', answer: 'Plan around €15 per page for written translation and €35 per hour for live interpretation as practical 2026 benchmarks. Complex documents and urgent appointments cost more.' },
];

export const Route = createFileRoute('/guides/apostilles-and-court-translators-montenegro')({
  head: () => ({
    meta: [
      { title: 'Apostilles and court-appointed translators in Montenegro (2026 guide)' },
      { name: 'description', content: 'Which documents must be apostilled before flying to Montenegro and why court-appointed Montenegrin translators are mandatory for MUP, leases, and property.' },
      { property: 'og:title', content: 'Apostilles and court-appointed translators in Montenegro (2026 guide)' },
      { property: 'og:description', content: 'Pre-flight apostilles, sudski tumac requirements, and translation budget benchmarks.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/apostilles-and-court-translators-montenegro` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/apostilles-and-court-translators-montenegro` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: ApostillesGuide,
});

function ApostillesGuide() {
  return (
    <GuideLayout
      breadcrumb="Apostilles and translators"
      eyebrow="Paperwork"
      title="Apostilles and court-appointed translators"
      summary="Montenegro residency and property paperwork starts before you fly. Apostille a criminal record certificate issued within the last 6 months, your marriage certificate where relevant, and birth certificates for children under 18. Once you arrive, a court-appointed Montenegrin translator, or sudski tumac, is required for official contracts, property deeds, vehicle purchases, and MUP filings. Budget around €15 per page for translation and €35 per hour for live interpretation."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Apostilles to arrange before flying</h2>
        <ul className="guide-checklist">
          <li>Certificate of no criminal record issued within the last 6 months.</li>
          <li>Marriage certificate where your family situation requires it.</li>
          <li>Birth certificates for children under 18.</li>
          <li>Passport copies and proof of address for every applicant.</li>
          <li>Confirm the full list with your attorney before submitting to MUP.</li>
        </ul>
      </section>

      <section>
        <h2>Why a court-appointed translator is mandatory</h2>
        <p>A casual translator or a bilingual friend cannot certify official documents. Foreign nationals are expected to use a court-appointed Montenegrin translator, known as a sudski tumac, for officially recognised translations. That applies to contracts, property deeds, vehicle purchases, and the supporting file you submit to MUP. Ask your attorney for a recommended translator who can stamp and certify the work.</p>
      </section>

      <section>
        <h2>Budgeting for translation</h2>
        <table className="guide-table">
          <thead><tr><th>Service</th><th>Practical 2026 benchmark</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Written page translation</td><td>About €15 per page</td><td>Complex legal text can cost more</td></tr>
            <tr><td>Live interpretation</td><td>About €35 per hour</td><td>Useful for notary and bank appointments</td></tr>
            <tr><td>Urgent turnaround</td><td>Variable premium</td><td>Confirm the fee before you book</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

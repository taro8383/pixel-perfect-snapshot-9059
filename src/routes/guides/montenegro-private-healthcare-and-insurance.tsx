import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Do I need health insurance for a residence permit?', answer: 'Yes. Health insurance is part of the residence permit process. Confirm the current policy requirements with your licensed attorney before you buy coverage, because accepted limits can change.' },
  { question: 'What coverage limit should I choose?', answer: 'Treat €30,000 as a minimum. Families, outdoor enthusiasts, and people with existing conditions should look at €50,000 to €100,000 in medical coverage.' },
  { question: 'Can I buy antibiotics without a prescription?', answer: 'Many antibiotics and everyday medications require a local prescription in Montenegro. Bring a supply of essential medication with the original packaging and a copy of your prescription.' },
];

export const Route = createFileRoute('/guides/montenegro-private-healthcare-and-insurance')({
  head: () => ({
    meta: [
      { title: 'Healthcare and health insurance in Montenegro for expats (2026 guide)' },
      { name: 'description', content: 'Navigating public vs. private clinics in Montenegro in 2026, mandatory health insurance for residence permits, emergency coverage limits, and pharmacy rules.' },
      { property: 'og:title', content: 'Healthcare and health insurance in Montenegro for expats (2026 guide)' },
      { property: 'og:description', content: 'Public and private clinics, required coverage, emergency limits, and local pharmacy rules.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/montenegro-private-healthcare-and-insurance` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/montenegro-private-healthcare-and-insurance` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: HealthcareGuide,
});

function HealthcareGuide() {
  return (
    <GuideLayout
      breadcrumb="Healthcare and insurance"
      eyebrow="Wellbeing"
      title="Healthcare and health insurance in Montenegro"
      summary="Montenegro has a public healthcare system and a growing set of private clinics, with the strongest private options in Podgorica and the coastal hubs. Health insurance is required for residence permit applications. Treat €30,000 as a minimum emergency medical limit and €50,000 to €100,000 as a safer range for families or outdoor activities. Many antibiotics and everyday medications need a local prescription, so plan your pharmacy routine before you fly."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Public and private care</h2>
        <table className="guide-table">
          <thead><tr><th>Option</th><th>Where it works best</th><th>What to expect</th></tr></thead>
          <tbody>
            <tr><td>Public healthcare</td><td>Basic and emergency care across the country</td><td>Longer waits and older facilities in some towns</td></tr>
            <tr><td>Private clinics</td><td>Podgorica, Tivat, Kotor, and Budva</td><td>Faster appointments and English-speaking staff in many practices</td></tr>
            <tr><td>Emergency coverage</td><td>Travel and residency policies</td><td>Check limits, exclusions, and evacuation terms</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Insurance for residency</h2>
        <p>Health insurance forms part of the residence permit file. Ask your licensed attorney exactly what MUP expects in your category and confirm the policy name and coverage period before purchase. A cheap policy that does not meet the filing requirement wastes both money and time.</p>
      </section>

      <section>
        <h2>Coverage limits that make sense</h2>
        <ul className="guide-checklist">
          <li>Use €30,000 as a minimum emergency medical limit.</li>
          <li>Consider €50,000 to €100,000 for families and people who hike, ski, or cycle.</li>
          <li>Check exclusions for pre-existing conditions and mountain rescue.</li>
          <li>Keep digital copies of your policy and emergency contact numbers.</li>
        </ul>
      </section>

      <section>
        <h2>Pharmacy rules</h2>
        <p>Many antibiotics and everyday medications require a local prescription. Bring an initial supply in original packaging with a copy of your prescription, then register with a local doctor who can issue renewals. Pharmacies in the main hubs are well stocked, but smaller towns may need an order from the nearest city.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

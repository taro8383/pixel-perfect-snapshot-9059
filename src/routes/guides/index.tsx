import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout, type GuideFaq } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const GUIDES = [
  {
    title: 'Montenegro relocation concierge vs. law firm vs. DIY',
    href: '/guides/montenegro-relocation-concierge-vs-law-firm' as const,
    description: 'Compare fixed-price arrival support, traditional legal services, and doing it yourself, including what each one actually covers.',
  },
  {
    title: 'Opening a bank account in Montenegro as a foreigner',
    href: '/guides/bank-account-and-residency-catch-22' as const,
    description: 'Solve the residence permit and bank account Catch-22 with the 2026 SEPA timeline, May property rules, and document checklist.',
  },
  {
    title: 'Montenegro residence permit routes for 2026 and 2027',
    href: '/guides/montenegro-residency-routes-2026-2027' as const,
    description: 'Compare company formation, property ownership, employment, and family reunification routes with MUP timelines and apostille requirements.',
  },
];

const FAQS: GuideFaq[] = [
  { question: 'Are these guides legal advice?', answer: 'No. These guides explain practical process and timing. Final legal filings, contracts, and tax structuring should always be confirmed with a licensed Montenegrin attorney or accountant.' },
  { question: 'How current is the information?', answer: 'Every guide is reviewed against 2026 rules and updated as bank, MUP, and residency practice changes. Each page carries a visible last-updated date.' },
  { question: 'Can you help me act on this?', answer: 'Yes. Our arrival concierge coordinates document readiness, airport pickup, bridge accommodation, verified viewings, White Card checks, and local handoffs.' },
];

export const Route = createFileRoute('/guides/')({
  head: () => ({
    meta: [
      { title: 'Montenegro relocation guides (2026) | Montenegro Landing Pad' },
      { name: 'description', content: 'Practical 2026 guides to Montenegro residency, banking, and arrival coordination, written by people who lived the process.' },
      { property: 'og:title', content: 'Montenegro relocation guides (2026)' },
      { property: 'og:description', content: 'Practical 2026 guides to Montenegro residency, banking, and arrival coordination.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/guides` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <GuideLayout
      breadcrumb="Guides"
      eyebrow="Field notes"
      title="Guides for a calmer move to Montenegro"
      summary="Each guide answers the questions newcomers ask before they fly, with 2026 rules, realistic timelines, and the practical handoffs that paperwork alone never covers."
      faqs={FAQS}
    >
      <div className="guide-internal-links">
        {GUIDES.map(guide => (
          <Link key={guide.href} to={guide.href}>
            <h2>{guide.title}</h2>
            <p>{guide.description}</p>
            <span>Read the guide <ArrowRight size={13}/></span>
          </Link>
        ))}
      </div>
    </GuideLayout>
  );
}

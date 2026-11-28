import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout, type GuideFaq } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const GUIDE_GROUPS = [
  {
    title: 'Plan your move',
    guides: [
      {
        title: 'Montenegro relocation concierge vs. law firm vs. DIY',
        href: '/guides/montenegro-relocation-concierge-vs-law-firm' as const,
        description: 'Compare fixed-price arrival support, traditional legal services, and doing it yourself, including what each one actually covers.',
      },
      {
        title: 'Montenegro residence permit routes for 2026 and 2027',
        href: '/guides/montenegro-residency-routes-2026-2027' as const,
        description: 'Compare company formation, property ownership, employment, and family reunification routes with MUP timelines and apostille requirements.',
      },
      {
        title: 'Moving to Montenegro checklist: your first 30 days',
        href: '/guides/moving-to-montenegro-checklist' as const,
        description: 'A four-phase arrival sequence covering apostilles, the White Card, 12-month leases, SEPA banking, and utilities.',
      },
      {
        title: 'Apostilles and court-appointed translators in Montenegro',
        href: '/guides/apostilles-and-court-translators-montenegro' as const,
        description: 'Which documents need an apostille and why a court-appointed translator is required for MUP filings.',
      },
      {
        title: 'Moving to Montenegro from the UK, US, or EU',
        href: '/guides/moving-to-montenegro-from-uk-us-eu' as const,
        description: 'Entry limits, apostilled criminal records, SEPA transfers, and property payment rules for foreign citizens.',
      },
      {
        title: 'Moving to Montenegro with family and pets',
        href: '/guides/moving-to-montenegro-with-family-and-pets' as const,
        description: 'Safety, schooling, pediatricians, family paperwork, and genuinely pet-friendly housing.',
      },
    ],
  },
  {
    title: 'Money and housing',
    guides: [
      {
        title: 'Opening a bank account in Montenegro as a foreigner',
        href: '/guides/bank-account-and-residency-catch-22' as const,
        description: 'Solve the residence permit and bank account Catch-22 with the 2026 SEPA timeline, May property rules, and document checklist.',
      },
      {
        title: 'Renting an apartment in Montenegro as a foreigner',
        href: '/guides/renting-apartment-montenegro-long-term' as const,
        description: 'Avoid June 1st summer eviction clauses, deposit scams, and leases that will not support MUP residency.',
      },
      {
        title: 'Cost of living in Montenegro in 2026',
        href: '/guides/cost-of-living-montenegro-2026' as const,
        description: 'Realistic monthly budgets for solo workers, couples, and families across six Montenegrin hubs.',
      },
      {
        title: 'Buying a car and driving in Montenegro',
        href: '/guides/buying-a-car-and-driving-in-montenegro' as const,
        description: 'Used-car checks, court-appointed translators, winter driving, tolls, and coastal parking.',
      },
    ],
  },
  {
    title: 'Arrive and settle',
    guides: [
      {
        title: 'Montenegro White Card registration in 24 hours',
        href: '/guides/white-card-bijeli-karton-registration' as const,
        description: 'The Bijeli Karton rule, tourist tax, border exit fines, and why the stamped slip matters for residency.',
      },
      {
        title: 'SIM cards, 5G eSIMs, and local apps',
        href: '/guides/montenegro-sim-esim-and-local-apps' as const,
        description: 'Carrier plans, a +382 number, apps that work, and how to avoid high-fee ATMs.',
      },
      {
        title: 'Setting up utilities and fiber internet',
        href: '/guides/montenegro-utilities-epcg-water-internet' as const,
        description: 'EPCG, Vodovod, Komunalno, and fiber checks for long-term renters.',
      },
      {
        title: 'Finding reliable tradespeople in Montenegro',
        href: '/guides/finding-reliable-tradespeople-montenegro' as const,
        description: 'Avoid ghosted quotes and foreigner markups with a vetted local tradespeople network.',
      },
      {
        title: 'Healthcare and health insurance in Montenegro',
        href: '/guides/montenegro-private-healthcare-and-insurance' as const,
        description: 'Public and private clinics, mandatory coverage, emergency limits, and pharmacy rules.',
      },
    ],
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
      summary="Each guide answers the questions newcomers ask before they fly, with 2026 rules, realistic timelines, and the practical handoffs that paperwork alone never covers. Browse by planning, money and housing, or the work of settling in."
      faqs={FAQS}
    >
      {GUIDE_GROUPS.map(group => (
        <section className="guide-category" key={group.title}>
          <h2>{group.title}</h2>
          <div className="guide-internal-links">
            {group.guides.map(guide => (
              <Link key={guide.href} to={guide.href}>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <span className="whitespace-nowrap inline-flex items-center gap-1.5">Read the guide <ArrowRight size={13}/></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <section className="guide-category">
        <h2>Compare places first</h2>
        <div className="guide-internal-links">
          <Link to="/locations"><h3>Location guides for six Montenegrin hubs</h3><p>Rent ranges, airport times, and the local checks that matter before you commit.</p><span className="whitespace-nowrap inline-flex items-center gap-1.5">Browse locations <ArrowRight size={13}/></span></Link>
        </div>
      </section>
      <section className="guide-category">
        <h2>More from Landing Pad</h2>
        <div className="guide-internal-links">
          <Link to="/services/property-watch-and-maintenance"><h3>Property Watch and home maintenance</h3><p>Monthly inspections, photo reports, and vetted repair coordination for owners who travel.</p><span className="whitespace-nowrap inline-flex items-center gap-1.5">View the service <ArrowRight size={13}/></span></Link>
          <Link to="/about/our-29-month-montenegro-story"><h3>Our 29-month Montenegro story</h3><p>Why we built a fixed-price, conflict-free arrival partner after a costly move of our own.</p><span className="whitespace-nowrap inline-flex items-center gap-1.5">Read our story <ArrowRight size={13}/></span></Link>
          <Link to="/resources/montenegro-expat-glossary"><h3>Montenegro expat glossary</h3><p>Plain-English definitions for boravak, MUP, Bijeli Karton, and the other terms you will hear.</p><span className="whitespace-nowrap inline-flex items-center gap-1.5">Open the glossary <ArrowRight size={13}/></span></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

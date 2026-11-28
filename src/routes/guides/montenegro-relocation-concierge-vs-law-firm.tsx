import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Does a relocation concierge replace a lawyer?', answer: 'No. Montenegro Landing Pad coordinates practical arrival steps and document readiness. Licensed independent Montenegrin attorneys handle MUP legal filings, tax structuring, and notarized contract drafting.' },
  { question: 'Why not just use a real estate agent?', answer: 'Traditional agents are usually paid by landlords, so their loyalty is split. We take no landlord or contractor kickbacks, and our fixed fee means our only client is you.' },
  { question: 'What exactly is guaranteed?', answer: 'We guarantee 5+ verified, non-scam apartment viewings within 72 hours of kickoff, and a full refund plus up to €300 toward bridge accommodation if we miss that execution target. Legal approvals from MUP and banks are outside our control.' },
];

export const Route = createFileRoute('/guides/montenegro-relocation-concierge-vs-law-firm')({
  head: () => ({
    meta: [
      { title: 'Montenegro relocation concierge vs. law firm vs. DIY (2026 comparison)' },
      { name: 'description', content: 'Compare hiring a Montenegro arrival concierge, a traditional law firm, or relocating DIY. Transparent €599 fixed pricing, timelines, and what lawyers do not cover.' },
      { property: 'og:title', content: 'Montenegro relocation concierge vs. law firm vs. DIY (2026 comparison)' },
      { property: 'og:description', content: 'Transparent €599 fixed pricing, timelines, and what lawyers do not cover.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/montenegro-relocation-concierge-vs-law-firm` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/montenegro-relocation-concierge-vs-law-firm` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: RelocationComparisonGuide,
});

function RelocationComparisonGuide() {
  return (
    <GuideLayout
      breadcrumb="Concierge vs. law firm"
      eyebrow="Comparison"
      title="Montenegro relocation concierge vs. law firm vs. DIY"
      summary="Licensed lawyers handle MUP filings and notarized contracts. Real estate agents earn landlord commissions and stop once a lease is signed. Neither meets you at the airport, checks your White Card, protects you from June 1st summer eviction clauses, or sets up fiber and tradespeople. That operational gap is what a fixed-price arrival concierge fills."
      faqs={FAQS}
    >
      <section>
        <h2>The real difference is who owns the landing</h2>
        <p>A law firm solves a legal problem. An arrival concierge solves the physical first two weeks. If you go DIY, you carry both jobs while learning a small-village system where nothing moves without local relationships. Our role starts before your flight and ends when you have working internet, a safe 12-month lease, and a roster of vetted tradespeople.</p>
      </section>

      <section>
        <h2>Side-by-side comparison</h2>
        <table className="guide-table">
          <thead><tr><th>What matters</th><th>DIY</th><th>Traditional law firm</th><th>Montenegro Landing Pad</th></tr></thead>
          <tbody>
            <tr><td>Pricing transparency</td><td>Unpredictable, paid through trial and error</td><td>Hourly or custom quote</td><td>Fixed €599, or €199 deposit plus €400 after 5 verified viewings</td></tr>
            <tr><td>Airport and bridge stay</td><td>You arrange everything remotely</td><td>Not covered</td><td>Tivat or Podgorica pickup and pre-arranged bridge hotel</td></tr>
            <tr><td>12-month lease and eviction check</td><td>You discover June 1st clauses after signing</td><td>Contract drafting only if requested</td><td>5+ verified listings and bilingual lease checklist before you commit</td></tr>
            <tr><td>MUP and lawyer coordination</td><td>You queue and file yourself</td><td>Core service</td><td>Document readiness and warm handoff to licensed attorneys</td></tr>
            <tr><td>Utilities, fiber, and tradespeople</td><td>You search alone, often without local references</td><td>Not covered</td><td>Fiber setup and 20+ vetted local tradespeople nationwide</td></tr>
            <tr><td>Execution guarantee</td><td>No timeline and no recourse</td><td>No timeline is guaranteed</td><td>5+ verified viewings in 72 hours or a full refund plus €300 toward accommodation</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>The boundary we do not cross</h2>
        <p>We are a practical settling-in coordinator, not a law firm or real estate agency. We prepare documents, verify apartments, and coordinate local handoffs. Licensed independent Montenegrin attorneys and accountants handle MUP legal filings, tax structuring, and notarized contracts. Your legal decisions stay with qualified professionals.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides">All Montenegro guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

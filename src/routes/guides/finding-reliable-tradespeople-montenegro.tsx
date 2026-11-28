import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Why is Google Maps unreliable for home repairs?', answer: 'Listings are often stale, unresponsive, or not actually serving your town. Local maintenance runs on personal introductions, so a name from a trusted neighbour is worth more than a high star rating.' },
  { question: 'How do I avoid foreigner pricing?', answer: 'Ask for a written scope and price before work starts, get a second quote, and use a local coordinator who knows fair rates. Agree on the price for the whole job rather than an open-ended hourly arrangement.' },
  { question: 'What should I service before summer and winter?', answer: 'Have air conditioning checked before the summer heat and heating systems serviced before winter. In coastal flats, also check damp, seals, and dehumidification.' },
];

export const Route = createFileRoute('/guides/finding-reliable-tradespeople-montenegro')({
  head: () => ({
    meta: [
      { title: 'How to find reliable plumbers, electricians, and repair techs in Montenegro' },
      { name: 'description', content: 'Why Google Maps fails for home repairs in Montenegro, how to avoid foreigner pricing markups, and how our 20+ vetted local tradespeople network works.' },
      { property: 'og:title', content: 'How to find reliable plumbers, electricians, and repair techs in Montenegro' },
      { property: 'og:description', content: 'Local introductions, fair pricing checks, seasonal servicing, and a vetted tradespeople network.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/finding-reliable-tradespeople-montenegro` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/finding-reliable-tradespeople-montenegro` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: TradespeopleGuide,
});

function TradespeopleGuide() {
  return (
    <GuideLayout
      breadcrumb="Finding tradespeople"
      eyebrow="Local network"
      title="Finding reliable tradespeople in Montenegro"
      summary="Home maintenance in Montenegro runs on the question ‘who do you know?’ rather than a Google Maps search. Common newcomer problems include ghosted quotes, no-shows, unannounced price hikes, and foreigner markups. Service air conditioning before summer and heating before winter, and get written scope and price before work starts. Montenegro Landing Pad offers a 90-day Local Price Tradespeople Shield and per-job repair coordination through 20+ vetted local tradespeople nationwide."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Why the usual search fails</h2>
        <p>Online listings are frequently outdated and phone numbers go unanswered. In small-village culture, work gets done through trusted introductions. A name passed by a neighbour or building manager carries more weight than a high star rating, so building a local roster early saves months of frustration.</p>
      </section>

      <section>
        <h2>Pitfalls that hit newcomers</h2>
        <ul className="guide-checklist">
          <li>Quotes that are given verbally and then quietly increased on arrival.</li>
          <li>Tradespeople who confirm and then stop answering messages.</li>
          <li>Foreigner pricing that sits well above local rates for the same job.</li>
          <li>No written scope, which makes it hard to challenge the final bill.</li>
          <li>Seasonal bottlenecks when everyone needs air conditioning or heating at once.</li>
        </ul>
      </section>

      <section>
        <h2>Seasonal checks to schedule</h2>
        <table className="guide-table">
          <thead><tr><th>Season</th><th>What to service</th><th>Why it matters</th></tr></thead>
          <tbody>
            <tr><td>Before summer</td><td>Air conditioning units and filters</td><td>Cooling demand peaks and technicians book out</td></tr>
            <tr><td>Before winter</td><td>Heating, insulation, and damp</td><td>Coastal humidity and mountain cold expose weak systems</td></tr>
            <tr><td>Any time</td><td>Plumbing seals and electrical safety</td><td>Older buildings hide small problems until they become urgent</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>How the Local Price Shield helps</h2>
        <p>Our 90-day Local Price Tradespeople Shield gives newcomers access to 20+ vetted plumbers, electricians, and appliance technicians at local rates. Per-job repair coordination means you get a named person, a written scope, and a fair price instead of a guessing game. That support is available nationwide, not just in the coastal hubs.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

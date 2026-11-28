import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'How much does a solo remote worker need each month?', answer: 'A realistic 2026 range is €1,200 to €1,800 per month. That covers a one-bedroom rental, utilities, groceries, local transport, and a modest budget for private healthcare or comfort. Coastal hubs sit at the top of the range and inland towns at the bottom.' },
  { question: 'What buffer should I bring before I land?', answer: 'Plan for €3,000 to €5,000 in initial funds. It covers rental deposits, a bridge hotel stay, residency and translator fees, a local SIM, and the small setup costs that appear in the first two weeks.' },
  { question: 'Is the coast much more expensive than Podgorica?', answer: 'Yes, mainly on rent. Tivat, Kotor, and Budva carry a summer premium, while Podgorica, Danilovgrad, and Kolašin offer substantially lower monthly rents on comparable one-bedroom apartments.' },
];

export const Route = createFileRoute('/guides/cost-of-living-montenegro-2026')({
  head: () => ({
    meta: [
      { title: 'Cost of living in Montenegro in 2026: realistic monthly budgets' },
      { name: 'description', content: 'Real 2026 monthly budgets for expats, remote workers, couples, and families in Montenegro across Tivat, Budva, Podgorica, Bar, Kolašin, and Danilovgrad.' },
      { property: 'og:title', content: 'Cost of living in Montenegro in 2026: realistic monthly budgets' },
      { property: 'og:description', content: 'Realistic monthly spending for solo workers, couples, and families across six Montenegrin hubs.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/cost-of-living-montenegro-2026` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/cost-of-living-montenegro-2026` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: CostOfLivingGuide,
});

function CostOfLivingGuide() {
  return (
    <GuideLayout
      breadcrumb="Cost of living"
      eyebrow="Budgets"
      title="Cost of living in Montenegro in 2026"
      summary="A solo remote worker should budget €1,200 to €1,800 per month. A couple needs €1,400 to €2,100 or more, and a family with schooling should plan for €2,850 to €4,300. Those figures assume an established home, not a fresh arrival. Starting from scratch needs a €3,000 to €5,000 buffer for rental deposits, a bridge hotel, residency and translator fees, and basic setup."
      faqs={FAQS}
    >
      <section>
        <h2>Realistic monthly budgets</h2>
        <table className="guide-table">
          <thead><tr><th>Household</th><th>Rent and utilities</th><th>Food and groceries</th><th>Transport</th><th>Private healthcare and comfort</th><th>Monthly total</th></tr></thead>
          <tbody>
            <tr><td>Solo remote worker</td><td>€500 to €850</td><td>€250 to €350</td><td>€80 to €150</td><td>€150 to €350</td><td>€1,200 to €1,800</td></tr>
            <tr><td>Couple, coastal or capital</td><td>€650 to €1,100</td><td>€400 to €550</td><td>€120 to €250</td><td>€230 to €500</td><td>€1,400 to €2,100+</td></tr>
            <tr><td>Family with schooling</td><td>€1,000 to €1,600</td><td>€650 to €900</td><td>€250 to €450</td><td>€950 to €1,350</td><td>€2,850 to €4,300</td></tr>
          </tbody>
        </table>
        <p>Food costs are fairly consistent across the country. Rent and schooling drive most of the difference between households and between hubs.</p>
      </section>

      <section>
        <h2>Practical ways to keep costs down</h2>
        <ul className="guide-checklist">
          <li>Choose rent deliberately. Podgorica, Danilovgrad, and Kolašin are meaningfully cheaper than Tivat, Budva, and Kotor on a comparable one-bedroom flat.</li>
          <li>Avoid Euronet ATM conversion fees. Use bank-owned ATMs and decline the conversion offer so your own bank sets the exchange rate.</li>
          <li>Ask about insulation before signing a coastal winter lease. Electric heating in an uninsulated flat can spike your EPCG bill well above the summer estimate.</li>
          <li>Buy local staples and seasonal produce. Imported goods carry a noticeable premium, especially on the coast and in smaller towns.</li>
          <li>Confirm that fiber internet is available at the exact address, since older buildings in old-town areas can limit your options.</li>
        </ul>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm <ArrowRight size={13}/></Link>
          <Link to="/guides">All Montenegro guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

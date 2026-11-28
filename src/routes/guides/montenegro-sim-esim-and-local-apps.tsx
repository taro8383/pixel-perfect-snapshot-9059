import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Which carrier should I use for a tourist eSIM?', answer: 'Crnogorski Telekom, ONE, and m:tel all sell 5G tourist SIM and eSIM plans. Compare current price, data allowance, and validity, and expect passport or ID verification at purchase.' },
  { question: 'Why do I need a local +382 number?', answer: 'Landlords, tradespeople, banks, and delivery services use WhatsApp and Viber. A +382 number makes you reachable and avoids the awkwardness of an international number that people may not call.' },
  { question: 'Which delivery and taxi apps work in Montenegro?', answer: 'Glovo operates in the main hubs. Uber, Bolt, and Wolt do not operate here, so plan on local taxis, rental cars, or trusted drivers.' },
];

export const Route = createFileRoute('/guides/montenegro-sim-esim-and-local-apps')({
  head: () => ({
    meta: [
      { title: 'Montenegro SIM cards, 5G eSIMs, and essential local apps (2026)' },
      { name: 'description', content: 'Best 2026 Montenegro eSIM and local +382 SIM plans (Telekom, ONE, m:tel), plus which delivery, taxi, and payment apps actually work on the ground.' },
      { property: 'og:title', content: 'Montenegro SIM cards, 5G eSIMs, and essential local apps (2026)' },
      { property: 'og:description', content: 'Carrier plans, a local +382 number, working apps, and how to avoid ATM conversion fees.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/montenegro-sim-esim-and-local-apps` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/montenegro-sim-esim-and-local-apps` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: SimAndAppsGuide,
});

function SimAndAppsGuide() {
  return (
    <GuideLayout
      breadcrumb="SIM cards and apps"
      eyebrow="Connected from day one"
      title="SIM cards, 5G eSIMs, and local apps"
      summary="Crnogorski Telekom, ONE, and m:tel all offer 5G tourist SIM and eSIM plans in 2026, typically €10 to €20 for 500 GB to 1 TB over 15 to 45 days, with passport or ID verification required. Activate a +382 number for WhatsApp and Viber so landlords and tradespeople can reach you. Glovo handles deliveries in the main hubs, while Uber, Bolt, and Wolt do not operate here. Use NLB or Erste bank ATMs and decline dynamic currency conversion to avoid high-fee Euronet withdrawals."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Choosing a SIM or eSIM</h2>
        <ul className="guide-checklist">
          <li>Crnogorski Telekom, ONE, and m:tel all sell 5G tourist plans.</li>
          <li>Typical pricing is €10 to €20 for 500 GB to 1 TB over 15 to 45 days.</li>
          <li>Have your passport or ID ready because verification is required.</li>
          <li>Install an eSIM before you fly if you want connectivity the moment you land.</li>
        </ul>
      </section>

      <section>
        <h2>Why a +382 number matters</h2>
        <p>Most local communication happens on WhatsApp and Viber. Landlords confirm viewings there, tradespeople send photos, and delivery drivers message before arriving. A local +382 number makes you reachable in the same way residents are, and it avoids missed calls from numbers people assume are international.</p>
      </section>

      <section>
        <h2>Apps that actually work here</h2>
        <table className="guide-table">
          <thead><tr><th>Need</th><th>What works</th><th>What does not</th></tr></thead>
          <tbody>
            <tr><td>Food and groceries</td><td>Glovo in the main hubs</td><td>Wolt and Uber Eats</td></tr>
            <tr><td>Rides</td><td>Local taxis and trusted drivers</td><td>Uber and Bolt</td></tr>
            <tr><td>Messaging</td><td>WhatsApp and Viber on +382</td><td>Reliance on international SMS</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Avoiding ATM conversion fees</h2>
        <p>Euronet machines often offer a conversion at a poor rate with high fees. Use NLB or Erste bank ATMs instead and decline dynamic currency conversion so your own bank applies the exchange rate. Check your bank’s foreign withdrawal allowance before you travel.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities and fiber internet <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

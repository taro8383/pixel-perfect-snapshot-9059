import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { waLink } from '@/components/booking-drawer';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'What does Property Watch include?', answer: 'Monthly subscriptions from €59 to €149 include scheduled inspections, humidity and winter freeze checks, utility and mail monitoring, and timestamped photo reports.' },
  { question: 'How does per-job repair coordination work?', answer: 'We dispatch from 20+ vetted local tradespeople, handle bilingual translation, agree the scope and price in writing, and charge €39 to €99 per job for coordination with zero hidden markups.' },
  { question: 'Can you support a property I do not live in?', answer: 'Yes. The service is built for second-home owners and settled expats who travel. We check the property while you are away and coordinate repairs when something needs attention.' },
];

export const Route = createFileRoute('/services/property-watch-and-maintenance')({
  head: () => ({
    meta: [
      { title: 'Montenegro Property Watch and home maintenance concierge (2026)' },
      { name: 'description', content: 'Monthly property inspections, photo reports, winter storm checks, and vetted repair coordination across Montenegro from €59/month.' },
      { property: 'og:title', content: 'Montenegro Property Watch and home maintenance concierge (2026)' },
      { property: 'og:description', content: 'Monthly inspections and vetted repair coordination for second-home owners and travelling expats.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_URL}/services/property-watch-and-maintenance` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/services/property-watch-and-maintenance` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: PropertyWatch,
});

function PropertyWatch() {
  return (
    <GuideLayout
      breadcrumb="Property Watch"
      eyebrow="Service"
      title="Property Watch and home maintenance"
      summary="Montenegro Property Watch looks after homes while you are away. Subscriptions from €59 to €149 per month cover scheduled inspections, humidity and winter freeze checks, utility and mail monitoring, and timestamped photo reports. Per-job repair coordination from €39 to €99 dispatches our 20+ vetted local tradespeople with bilingual translation and zero hidden markups."
      faqs={FAQS}
      bookingDrawer
      bottomCta={
        <div className="guide-cta-band">
          <h2>Ask about your property</h2>
          <p>Open the booking drawer, or send a pre-filled WhatsApp inquiry with your location and the checks you need.</p>
          <div className="guide-cta-actions">
            <Button variant="editorial" asChild><a href={waLink("Hi! I'd like to ask about Montenegro Property Watch and home maintenance for my apartment or house.")} target="_blank" rel="noreferrer">Send a WhatsApp inquiry <ArrowRight/></a></Button>
          </div>
        </div>
      }
    >
      <section>
        <h2>Property Watch subscriptions</h2>
        <table className="guide-table">
          <thead><tr><th>Plan</th><th>Monthly</th><th>What is covered</th></tr></thead>
          <tbody>
            <tr><td>Essential</td><td>€59</td><td>One scheduled inspection and timestamped photo report each month</td></tr>
            <tr><td>Standard</td><td>€99</td><td>Two inspections, utility and mail monitoring, and humidity checks</td></tr>
            <tr><td>Winter Plus</td><td>€149</td><td>Storm and freeze checks, heating verification, and priority reporting</td></tr>
          </tbody>
        </table>
        <p>Every visit produces a dated photo report so you can see the state of the property without relying on a phone call.</p>
      </section>

      <section>
        <h2>Per-job repair concierge</h2>
        <ul className="guide-checklist">
          <li>Coordination fee from €39 to €99 per job, agreed before work starts.</li>
          <li>Dispatch from 20+ vetted plumbers, electricians, and AC and appliance technicians.</li>
          <li>Bilingual translation so scope and price are clear to both sides.</li>
          <li>Zero hidden markups on the tradesperson’s invoice.</li>
        </ul>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/finding-reliable-tradespeople-montenegro">Finding reliable tradespeople <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities and fiber internet <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

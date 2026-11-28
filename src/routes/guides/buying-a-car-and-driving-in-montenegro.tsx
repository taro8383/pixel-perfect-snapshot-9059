import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Do I really need a car in Montenegro?', answer: 'For most newcomers, yes. Public transport works on the main corridors, but beaches, mountain trailheads, rural homes, and many job centres sit off those routes. A car turns a two-hour planning exercise into a normal errand.' },
  { question: 'Can I buy a car without a court-appointed translator?', answer: 'For official vehicle purchase contracts, foreigners are expected to use a court-appointed Montenegrin translator, known as a sudski tumac. A bilingual friend cannot certify the document for registration.' },
  { question: 'What should I check for mountain driving?', answer: 'Winter tyres, a working heater, and enough clearance matter in Kolašin and Durmitor. Check road conditions before you go, and allow extra time in snow.' },
];

export const Route = createFileRoute('/guides/buying-a-car-and-driving-in-montenegro')({
  head: () => ({
    meta: [
      { title: 'Buying a car and driving in Montenegro as an expat (2026 guide)' },
      { name: 'description', content: 'Why a car is essential in Montenegro, used-car market pitfalls, court-appointed translators for vehicle transfers, winter rules, and parking realities.' },
      { property: 'og:title', content: 'Buying a car and driving in Montenegro as an expat (2026 guide)' },
      { property: 'og:description', content: 'Used-car checks, translation requirements, winter driving, tolls, and coastal parking.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/buying-a-car-and-driving-in-montenegro` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/buying-a-car-and-driving-in-montenegro` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: CarGuide,
});

function CarGuide() {
  return (
    <GuideLayout
      breadcrumb="Cars and driving"
      eyebrow="Getting around"
      title="Buying a car and driving in Montenegro"
      summary="Public transport covers the main corridors but leaves out beaches, mountain trailheads, rural homes, and many everyday errands. A car effectively unlocks the country. The used-car market is small, so inspect history carefully, and foreigners need a court-appointed translator, or sudski tumac, for vehicle purchase contracts. Winter driving in Kolašin and Durmitor demands proper tyres and heating, while the Sozina tunnel is a paid shortcut to the south."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>Why a car changes everything</h2>
        <p>Buses and trains connect Podgorica, the coast, and a few inland towns. Beyond those corridors, schedules are thin and routes are slow. Owning a car means you can view apartments on short notice, reach a doctor in the nearest city, and visit the mountains without building the day around a timetable.</p>
      </section>

      <section>
        <h2>Navigating the used-car market</h2>
        <ul className="guide-checklist">
          <li>Stock is limited, so compare several cars before committing.</li>
          <li>Ask for service history and check for accident damage in person.</li>
          <li>Confirm that the seller can transfer ownership cleanly before you pay.</li>
          <li>Budget for registration, insurance, and any required translation.</li>
        </ul>
      </section>

      <section>
        <h2>Translation and paperwork</h2>
        <p>Foreign nationals use a court-appointed Montenegrin translator, known as a sudski tumac, for officially recognised vehicle contracts. The translator certifies the document for registration, so this is not a job for a casual bilingual helper. Ask your attorney or translator for the accepted format before you sign.</p>
      </section>

      <section>
        <h2>Winter, tolls, and parking</h2>
        <table className="guide-table">
          <thead><tr><th>Situation</th><th>What to prepare</th><th>Where it matters most</th></tr></thead>
          <tbody>
            <tr><td>Mountain winter</td><td>Winter tyres, working heater, and road condition checks</td><td>Kolašin and Durmitor</td></tr>
            <tr><td>Coastal summer</td><td>Parking plan and extra journey time</td><td>Budva, Tivat, and Kotor</td></tr>
            <tr><td>Crossing to the south</td><td>Sozina tunnel toll</td><td>Route between Podgorica and Bar</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/apostilles-and-court-translators-montenegro">Apostilles and court translators <ArrowRight size={13}/></Link>
          <Link to="/guides/finding-reliable-tradespeople-montenegro">Finding reliable tradespeople <ArrowRight size={13}/></Link>
          <Link to="/locations/kolasin-relocation">Kolašin location guide <ArrowRight size={13}/></Link>
          <Link to="/locations/budva-riviera-relocation">Budva location guide <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

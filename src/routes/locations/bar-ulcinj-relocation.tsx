import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Is Bar cheaper than Budva?', answer: 'Yes. Bar typically runs 25 to 30 percent below Budva on comparable long-term rentals, while staying lively through the year thanks to the port, rail link, and local community.' },
  { question: 'How do I reach Bar and Ulcinj from the airports?', answer: 'Podgorica Airport, or TGD, is 45 to 60 minutes away via the Sozina tunnel. Tivat Airport, or TIV, takes 60 to 90 minutes depending on the route and traffic.' },
  { question: 'Should I worry about power and water on hillside properties?', answer: 'Hillside homes can see less stable water pressure and occasional power cuts. Ask for recent bills, confirm a backup plan, and consider a UPS for routers and work equipment.' },
];

export const Route = createFileRoute('/locations/bar-ulcinj-relocation')({
  head: () => ({
    meta: [
      { title: 'Moving to Bar and Ulcinj: affordable year-round coastal living (2026)' },
      { name: 'description', content: 'Relocating to Bar or Ulcinj in 2026. Flat walkable coastal living 25 to 30% cheaper than Budva, €300 to €750 rents, port/rail access, and hillside utility checks.' },
      { property: 'og:title', content: 'Moving to Bar and Ulcinj: affordable year-round coastal living (2026)' },
      { property: 'og:description', content: 'Affordable coastal rents, port and rail access, and hillside utility checks in Bar and Ulcinj.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/locations/bar-ulcinj-relocation` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/locations/bar-ulcinj-relocation` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: BarUlcinjGuide,
});

function BarUlcinjGuide() {
  return (
    <GuideLayout
      breadcrumb="Bar and Ulcinj"
      eyebrow="Location guide"
      title="Moving to Bar and Ulcinj"
      summary="Bar and Ulcinj deliver flat, walkable coastal living at roughly 25 to 30 percent below Budva. Podgorica Airport is 45 to 60 minutes away through the Sozina tunnel, and Tivat Airport takes 60 to 90 minutes. Indicative rents are €300 to €500 for a one-bedroom and €450 to €750 for a two-bedroom. Bar stays active year-round because of its port and rail link, while hillside homes need careful water and power checks."
      faqs={FAQS}
      bookingHub="Bar & Coast"
      sectionHref="/locations"
      sectionLabel="Locations"
    >
      <section>
        <h2>Access, port, and rail</h2>
        <ul className="guide-checklist">
          <li>Podgorica Airport, or TGD, is 45 to 60 minutes from Bar via the Sozina tunnel.</li>
          <li>Tivat Airport, or TIV, takes 60 to 90 minutes depending on the coastal route.</li>
          <li>Bar has a working port and rail connection, which keeps the town active outside summer.</li>
          <li>Ulcinj is quieter in winter and better suited to people who want space and sea air.</li>
        </ul>
      </section>

      <section>
        <h2>Rent and year-round value</h2>
        <ul className="guide-checklist">
          <li>Indicative one-bedroom rent is €300 to €500 per month, and two-bedroom rent is €450 to €750.</li>
          <li>Comparable long-term homes usually cost 25 to 30 percent less than in Budva.</li>
          <li>Insist on a written 12-month term that the landlord will sign and notarize for MUP.</li>
          <li>Ask whether beach-season clauses allow summer handover, and reject them in writing.</li>
        </ul>
      </section>

      <section>
        <h2>Hillside utility checks</h2>
        <p>Flats near the centre of Bar are generally straightforward. Hillside properties can have weaker water pressure and less stable electricity, particularly in older buildings. Ask for recent EPCG and Vodovod bills, test the pressure during a viewing, and plan a UPS backup for your router and work equipment if you will be working remotely.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/cost-of-living-montenegro-2026">Cost of living in Montenegro in 2026 <ArrowRight size={13}/></Link>
          <Link to="/locations">All location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

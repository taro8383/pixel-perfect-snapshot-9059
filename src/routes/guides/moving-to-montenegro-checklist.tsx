import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { Button } from '@/components/ui/button';
import { CHECKLIST_NAME, CHECKLIST_URL, homeUrl, SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'What happens if I miss the 24-hour White Card registration?', answer: 'The Bijeli Karton registration is tied to a small nightly tax of about €1. Missing it can lead to a border exit fine in the range of €60 to €600. Register through your host or accommodation provider within the first 24 hours and keep the confirmation.' },
  { question: 'Can I open a bank account before I have residency?', answer: 'A resident account usually needs a valid boravak permit. You can arrive with a non-resident account in some cases, but it comes with in-person checks and strict source-of-funds paperwork. Sequence your lease, MUP filing, and permit before the bank visit.' },
  { question: 'Do Uber, Bolt, or Wolt operate in Montenegro?', answer: 'No. Glovo works in the main hubs, but Uber, Bolt, and Wolt do not operate here. Plan on local taxis, rental cars, or rides from people you trust, especially for late airport arrivals.' },
];

export const Route = createFileRoute('/guides/moving-to-montenegro-checklist')({
  head: () => ({
    meta: [
      { title: 'Moving to Montenegro checklist: your first 30 days (2026 edition)' },
      { name: 'description', content: 'Step-by-step 2026 Montenegro arrival checklist covering pre-flight apostilles, 24-hour White Card registration, eSIMs, 12-month leases, SEPA banking, and utilities.' },
      { property: 'og:title', content: 'Moving to Montenegro checklist: your first 30 days (2026 edition)' },
      { property: 'og:description', content: 'A four-phase sequence for apostilles, White Card registration, housing, banking, and utilities.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/moving-to-montenegro-checklist` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/moving-to-montenegro-checklist` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: MovingChecklistGuide,
});

function ChecklistCta({ heading }: { heading: string }) {
  return (
    <div className="guide-cta-band">
      <h2>{heading}</h2>
      <p>Take the printable Google Doc version with you, or open our four-step booking drawer to check arrival availability.</p>
      <div className="guide-cta-actions">
        <Button variant="editorial" asChild><a href={CHECKLIST_URL} target="_blank" rel="noreferrer">Download the checklist <ArrowUpRight/></a></Button>
        <Button variant="editorial" asChild><a href={homeUrl('?booking=1')}>Open the booking drawer <ArrowRight/></a></Button>
      </div>
      <p className="guide-cta-note">{CHECKLIST_NAME}</p>
    </div>
  );
}

function MovingChecklistGuide() {
  return (
    <GuideLayout
      breadcrumb="First 30 days"
      eyebrow="Checklist"
      title="Moving to Montenegro checklist: your first 30 days"
      summary="Sequence matters more than speed here. If you open a bank account before you have a residence permit, sign a lease that cannot be notarized, or file with MUP before your apostilles arrive, you can lose months. Work through four phases in order: documents and connectivity before you fly, White Card registration in the first 24 hours, a legitimate 12-month home, then banking and utilities."
      faqs={FAQS}
      bottomCta={<ChecklistCta heading="Keep the checklist close" />}
    >
      <ChecklistCta heading="Start with the printable version" />

      <section>
        <h2>Phase 1: 14 to 30 days before you fly</h2>
        <ul className="guide-checklist">
          <li>Book 7 to 14 days of bridge accommodation so you have a legal address and time to view apartments without pressure.</li>
          <li>Check your 90/180-day visa-free entry allowance if you hold an EU, UK, US, CA, AU, or CH passport.</li>
          <li>Request a criminal record certificate issued within the last 6 months.</li>
          <li>Apostille marriage and birth certificates where your family situation requires them.</li>
          <li>Budget for court-appointed Montenegrin or Serbian translations rather than a casual translator.</li>
          <li>Pre-install a 5G tourist eSIM from Crnogorski Telekom, ONE, or m:tel so your phone works on landing.</li>
        </ul>
      </section>

      <section>
        <h2>Phase 2: your first 24 to 72 hours</h2>
        <ul className="guide-checklist">
          <li>Complete the 24-hour Bijeli Karton, or White Card, registration through your accommodation provider. The nightly tax is about €1, and missing it can bring a €60 to €600 border exit fine.</li>
          <li>Activate a local +382 number so WhatsApp and Viber reach you reliably.</li>
          <li>Install the apps that actually work here. Glovo covers the main hubs, while Uber, Bolt, and Wolt do not operate in Montenegro.</li>
          <li>Keep digital and paper copies of your passport, permit paperwork, and bridge stay confirmation.</li>
        </ul>
      </section>

      <section>
        <h2>Phase 3: secure a 12-month home</h2>
        <ul className="guide-checklist">
          <li>Reject any clause that limits the term to winter and hands the apartment to summer tourists from June 1st.</li>
          <li>Confirm in writing that the landlord will sign and notarize a 12-month contract before you pay a deposit.</li>
          <li>Verify fiber internet at the exact address, since older buildings can block a new connection.</li>
          <li>Photograph meters and the apartment condition on move-in day.</li>
        </ul>
      </section>

      <section>
        <h2>Phase 4: banking, SEPA, and utilities</h2>
        <ul className="guide-checklist">
          <li>Get your boravak residence permit before applying for a resident bank account.</li>
          <li>Use SEPA euro transfers, which became operational in Montenegro in October 2025, and keep a clean source-of-funds trail.</li>
          <li>From May 12, 2026, property purchases of €10,000 or more must pass through a Montenegrin bank account.</li>
          <li>Transfer EPCG electricity, Vodovod water, and Komunalno garbage accounts to your name with dated meter readings.</li>
          <li>Register the notarized lease for MUP once your attorney confirms the file is complete.</li>
        </ul>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes for 2026 and 2027 <ArrowRight size={13}/></Link>
          <Link to="/guides">All Montenegro guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

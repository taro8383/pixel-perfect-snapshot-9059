import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'What is boravak?', answer: 'Boravak is a residence permit. Privremeni boravak means temporary residence, and stalni boravak means permanent residence. Most newcomers first deal with temporary residence through MUP.' },
  { question: 'What is Bijeli Karton?', answer: 'Bijeli Karton, or White Card, is the tourist registration slip. Licensed hosts usually file it within 12 hours, while unregistered private stays require you to register within 24 hours.' },
  { question: 'Do I need a sudski tumac?', answer: 'Yes. A court-appointed Montenegrin translator is required for official contracts, property deeds, vehicle purchases, and MUP filings by foreign nationals.' },
];

export const Route = createFileRoute('/resources/montenegro-expat-glossary')({
  head: () => ({
    meta: [
      { title: 'Montenegro expat glossary: Boravak, MUP, Bijeli Karton, and key terms' },
      { name: 'description', content: 'Plain-English definitions of essential Montenegrin relocation, rental, and legal terms: Boravak, MUP, Bijeli Karton, Izjava, List Nepokretnosti, DOO, and more.' },
      { property: 'og:title', content: 'Montenegro expat glossary: Boravak, MUP, Bijeli Karton, and key terms' },
      { property: 'og:description', content: 'A plain-English A to Z of the terms newcomers meet in Montenegro.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/resources/montenegro-expat-glossary` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/resources/montenegro-expat-glossary` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: Glossary,
});

function Glossary() {
  return (
    <GuideLayout
      breadcrumb="Expat glossary"
      eyebrow="Reference"
      title="Montenegro expat glossary"
      summary="Montenegrin paperwork has its own vocabulary. This A to Z reference explains the terms you will meet in residency filings, rental contracts, utility setup, and property purchases, with links to the full guides where each topic is covered in detail."
      faqs={FAQS}
      checklistModal
    >
      <section>
        <h2>The terms you will actually hear</h2>
        <table className="guide-table">
          <thead><tr><th>Term</th><th>Plain-English meaning</th><th>Go deeper</th></tr></thead>
          <tbody>
            <tr><td>Bijeli Karton</td><td>White Card, the tourist registration slip filed within 12 or 24 hours</td><td><Link to="/guides/white-card-bijeli-karton-registration">Registration guide</Link></td></tr>
            <tr><td>Boravak</td><td>Residence permit. Privremeni boravak is temporary, stalni boravak is permanent</td><td><Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes</Link></td></tr>
            <tr><td>DOO</td><td>Limited liability company, a common route to temporary residency</td><td><Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes</Link></td></tr>
            <tr><td>EPCG and CEDIS</td><td>Electricity supplier and electricity distribution operator</td><td><Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities guide</Link></td></tr>
            <tr><td>Izjava</td><td>Notarized landlord consent used in residency files</td><td><Link to="/guides/renting-apartment-montenegro-long-term">Renting guide</Link></td></tr>
            <tr><td>JMBG</td><td>Personal identification number used in local administration</td><td><Link to="/guides/moving-to-montenegro-checklist">First 30 days</Link></td></tr>
            <tr><td>Katastar and List Nepokretnosti</td><td>Cadastre and the official property deed extract</td><td><Link to="/guides/apostilles-and-court-translators-montenegro">Translations guide</Link></td></tr>
            <tr><td>Komunalno</td><td>Municipal garbage and communal services billing</td><td><Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities guide</Link></td></tr>
            <tr><td>MUP</td><td>Ministry of Internal Affairs, which handles residence permits</td><td><Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes</Link></td></tr>
            <tr><td>SEPA</td><td>European payments area, operationally live in Montenegro from October 2025</td><td><Link to="/guides/bank-account-and-residency-catch-22">Banking guide</Link></td></tr>
            <tr><td>Sudski tumač</td><td>Court-appointed translator required for official documents</td><td><Link to="/guides/apostilles-and-court-translators-montenegro">Translations guide</Link></td></tr>
            <tr><td>Vodovod</td><td>Water utility and meter billing</td><td><Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities guide</Link></td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Keep the glossary close</h2>
        <p>Most of these terms appear within the first month of a move. Save this page alongside the first 30 days checklist, and confirm any document requirement with a licensed Montenegrin attorney before you submit it.</p>
      </section>

      <section>
        <h2>Where to go next</h2>
        <div className="guide-internal-links">
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/renting-apartment-montenegro-long-term">Renting an apartment long term <ArrowRight size={13}/></Link>
          <Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency Catch-22 <ArrowRight size={13}/></Link>
          <Link to="/guides">All guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Can a winter-only lease be extended for summer?', answer: 'Usually not. Many coastal landlords write October to May terms specifically to relet the same apartment to tourists from June 1st. Ask for a full 12-month written term before you pay anything and have your attorney review the clause.' },
  { question: 'How much deposit is normal in Montenegro?', answer: 'One month of rent is the common standard. Luxury or high-demand coastal units may ask for two or three months. Anything above that should be treated as a red flag unless it is clearly itemized in the notarized contract.' },
  { question: 'Why does the lease need to be notarized?', answer: 'MUP residency files typically rely on a registered 12-month lease. If a landlord refuses to sign in front of a notary, the address may not support your boravak application. Confirm acceptability with your licensed attorney before you transfer funds.' },
];

export const Route = createFileRoute('/guides/renting-apartment-montenegro-long-term')({
  head: () => ({
    meta: [
      { title: 'Renting an apartment in Montenegro as a foreigner (2026 guide)' },
      { name: 'description', content: 'How to secure a legitimate 12-month lease in Montenegro without falling for June 1st coastal summer-eviction traps, deposit scams, or un-notarized MUP contracts.' },
      { property: 'og:title', content: 'Renting an apartment in Montenegro as a foreigner (2026 guide)' },
      { property: 'og:description', content: 'Avoid June 1st eviction clauses, deposit scams, and leases that will not support MUP residency.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/guides/renting-apartment-montenegro-long-term` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/guides/renting-apartment-montenegro-long-term` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: RentingGuide,
});

function RentingGuide() {
  return (
    <GuideLayout
      breadcrumb="Renting long term"
      eyebrow="Housing"
      title="Renting an apartment in Montenegro as a foreigner"
      summary="The two biggest rental traps are winter-only leases and landlords who refuse to notarize. A winter lease runs from October to May and can leave you out on June 1st when summer tourists pay more. A landlord who will not sign and notarize a 12-month contract may leave you without the registered address that MUP residency needs. Secure both points in writing before you send a deposit."
      faqs={FAQS}
    >
      <section>
        <h2>The two traps that cost newcomers the most</h2>
        <h3>Winter-only coastal leases</h3>
        <p>In Tivat, Kotor, and Budva, some owners offer a cheap October to May let and plan to relet to tourists from June 1st. The rent looks reasonable until you discover there is no summer extension and you are competing with short-term guests for a new home. Ask for a full 12-month written term and read the end date out loud before you commit.</p>
        <h3>Landlords who refuse to notarize</h3>
        <p>A handshake agreement is not enough for a residency file. Temporary residence applications generally rely on a registered 12-month lease, and some landlords avoid notaries to keep their own tax arrangements informal. If the owner will not sign in front of a notary, treat the apartment as unsuitable for a long-term move.</p>
      </section>

      <section>
        <h2>What to verify before you pay a deposit</h2>
        <ul className="guide-checklist">
          <li>A written 12-month term with the start date, end date, and rent amount stated clearly.</li>
          <li>A landlord who agrees to sign and notarize the contract for MUP, known locally as boravak.</li>
          <li>Deposit rules you can see in writing. One month of rent is standard, and luxury units may ask for two or three months.</li>
          <li>Utilities billed separately, including EPCG electricity, Vodovod water, Komunalno garbage, and optical fiber internet.</li>
          <li>Dated photos of every meter and the general condition of the apartment on move-in day.</li>
          <li>A short written inventory of appliances and furniture so deductions at move-out are not a surprise.</li>
        </ul>
        <p>Never transfer a deposit to a private account without a signed document first. A reasonable owner will accept a notarized contract and a clear paper trail.</p>
      </section>

      <section>
        <h2>Indicative monthly rent by region</h2>
        <table className="guide-table">
          <thead><tr><th>Region</th><th>One bedroom</th><th>Two bedrooms</th><th>What to expect</th></tr></thead>
          <tbody>
            <tr><td>Coastal, Tivat, Kotor, Budva</td><td>€500 to €800</td><td>€750 to €1,200</td><td>Highest summer demand and the strongest June 1st eviction risk</td></tr>
            <tr><td>Podgorica</td><td>€350 to €550</td><td>€550 to €800</td><td>Wider supply and more year-round leases</td></tr>
            <tr><td>Bar</td><td>€300 to €500</td><td>€450 to €700</td><td>Coastal lifestyle with a softer price band</td></tr>
            <tr><td>Kolašin and Danilovgrad</td><td>€250 to €400</td><td>€400 to €600</td><td>Lower rent, quieter towns, and fewer listings</td></tr>
          </tbody>
        </table>
        <p>These are indicative ranges, not live quotes. Seasonal timing, furnishing, and the exact address move the number more than the city name does.</p>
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

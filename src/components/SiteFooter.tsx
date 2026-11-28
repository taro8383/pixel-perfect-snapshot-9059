import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { publicUrl } from '@/config/siteConfig';
import { waLink } from './booking-drawer';
import { useSiteChrome } from './SiteChrome';

const GUIDES = [
  { label: 'Concierge vs. law firm', to: '/guides/montenegro-relocation-concierge-vs-law-firm' as const },
  { label: 'Bank & residency Catch-22', to: '/guides/bank-account-and-residency-catch-22' as const },
  { label: 'Residency routes 2026', to: '/guides/montenegro-residency-routes-2026-2027' as const },
  { label: 'Long-term renting guide', to: '/guides/renting-apartment-montenegro-long-term' as const },
  { label: 'Cost of living 2026', to: '/guides/cost-of-living-montenegro-2026' as const },
  { label: 'Expat glossary', to: '/resources/montenegro-expat-glossary' as const },
];

const LOCATIONS = [
  { label: 'Tivat & Kotor Bay', to: '/locations/tivat-kotor-bay-relocation' as const },
  { label: 'Budva Riviera', to: '/locations/budva-riviera-relocation' as const },
  { label: 'Podgorica', to: '/locations/podgorica-relocation' as const },
  { label: 'Kolasin', to: '/locations/kolasin-relocation' as const },
  { label: 'Danilovgrad', to: '/locations/danilovgrad-relocation' as const },
  { label: 'Bar & Ulcinj', to: '/locations/bar-ulcinj-relocation' as const },
];

export function SiteFooter() {
  const { openBooking, openChecklist } = useSiteChrome();

  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="site-footer-top">
          <Link to="/" className="site-brand" aria-label="Montenegro Landing Pad home">
            <img src={publicUrl('/logo.svg')} alt="" aria-hidden="true" className="site-brand-mark" />
            <span className="site-brand-name">Montenegro Landing Pad</span>
          </Link>
          <div className="site-footer-intro">
            <h2>Your next chapter starts here.</h2>
            <Button variant="editorial" className="site-footer-cta" onClick={() => openBooking()}>Check availability <ArrowUpRight/></Button>
          </div>
        </div>

        <div className="site-footer-grid grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="site-footer-col">
            <span className="eyebrow">Coverage & contact</span>
            <p>A softer landing, nationwide.</p>
            <p>Tivat, Kotor, Budva, Podgorica, Danilovgrad, Kolasin, Bar</p>
            <a className="site-footer-whatsapp" href={waLink("Hi, I'm planning a move to Montenegro and have a question about the Landing Pad.")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12}/></a>
          </div>

          <div className="site-footer-col">
            <span className="eyebrow">Services</span>
            <Link to="/" hash="pricing">14-Day Landing Pad</Link>
            <Link to="/services/property-watch-and-maintenance">Property Watch & Repairs</Link>
            <button type="button" onClick={openChecklist}>Free 2026 Checklist</button>
            <Link to="/about/our-29-month-montenegro-story">Our 29-month story</Link>
          </div>

          <div className="site-footer-col">
            <span className="eyebrow">Essential guides</span>
            {GUIDES.map(guide => <Link key={guide.to} to={guide.to}>{guide.label}</Link>)}
            <Link to="/guides" className="site-footer-more">All guides <ArrowRight size={12}/></Link>
          </div>

          <div className="site-footer-col">
            <span className="eyebrow">Locations</span>
            {LOCATIONS.map(location => <Link key={location.to} to={location.to}>{location.label}</Link>)}
            <Link to="/locations" className="site-footer-more">All locations <ArrowRight size={12}/></Link>
          </div>
        </div>

        <div className="site-footer-bottom">© 2026 Montenegro Landing Pad</div>
      </div>
    </footer>
  );
}

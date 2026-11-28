import { useEffect, useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { publicUrl } from '@/config/siteConfig';
import { useSiteChrome } from './SiteChrome';

const GUIDE_GROUPS = [
  {
    label: 'Residency & banking',
    links: [
      { label: 'Concierge vs. law firm', to: '/guides/montenegro-relocation-concierge-vs-law-firm' as const },
      { label: 'Residency routes 2026', to: '/guides/montenegro-residency-routes-2026-2027' as const },
      { label: 'Bank & residency Catch-22', to: '/guides/bank-account-and-residency-catch-22' as const },
      { label: 'Apostilles & translators', to: '/guides/apostilles-and-court-translators-montenegro' as const },
      { label: 'Healthcare & insurance', to: '/guides/montenegro-private-healthcare-and-insurance' as const },
      { label: 'From the UK, US or EU', to: '/guides/moving-to-montenegro-from-uk-us-eu' as const },
    ],
  },
  {
    label: 'Rentals & costs',
    links: [
      { label: 'Long-term renting guide', to: '/guides/renting-apartment-montenegro-long-term' as const },
      { label: 'Cost of living 2026', to: '/guides/cost-of-living-montenegro-2026' as const },
      { label: 'Buying a car & driving', to: '/guides/buying-a-car-and-driving-in-montenegro' as const },
      { label: 'Moving with family & pets', to: '/guides/moving-to-montenegro-with-family-and-pets' as const },
    ],
  },
  {
    label: 'Arrival operations',
    links: [
      { label: 'Your first 30 days', to: '/guides/moving-to-montenegro-checklist' as const },
      { label: 'White Card registration', to: '/guides/white-card-bijeli-karton-registration' as const },
      { label: 'Utilities & fiber internet', to: '/guides/montenegro-utilities-epcg-water-internet' as const },
      { label: 'SIM cards & local apps', to: '/guides/montenegro-sim-esim-and-local-apps' as const },
      { label: 'Finding reliable tradespeople', to: '/guides/finding-reliable-tradespeople-montenegro' as const },
    ],
  },
];

const MOBILE_GUIDE_LINKS = [
  { label: 'Concierge vs. law firm', to: '/guides/montenegro-relocation-concierge-vs-law-firm' as const },
  { label: 'Residency routes 2026', to: '/guides/montenegro-residency-routes-2026-2027' as const },
  { label: 'Bank & residency Catch-22', to: '/guides/bank-account-and-residency-catch-22' as const },
  { label: 'Apostilles & translators', to: '/guides/apostilles-and-court-translators-montenegro' as const },
  { label: 'Healthcare & insurance', to: '/guides/montenegro-private-healthcare-and-insurance' as const },
  { label: 'From the UK, US or EU', to: '/guides/moving-to-montenegro-from-uk-us-eu' as const },
  { label: 'Long-term renting guide', to: '/guides/renting-apartment-montenegro-long-term' as const },
  { label: 'Cost of living 2026', to: '/guides/cost-of-living-montenegro-2026' as const },
  { label: 'Buying a car & driving', to: '/guides/buying-a-car-and-driving-in-montenegro' as const },
  { label: 'Moving with family & pets', to: '/guides/moving-to-montenegro-with-family-and-pets' as const },
  { label: 'Your first 30 days', to: '/guides/moving-to-montenegro-checklist' as const },
  { label: 'White Card registration', to: '/guides/white-card-bijeli-karton-registration' as const },
  { label: 'Utilities & fiber internet', to: '/guides/montenegro-utilities-epcg-water-internet' as const },
  { label: 'SIM cards & local apps', to: '/guides/montenegro-sim-esim-and-local-apps' as const },
  { label: 'Finding reliable tradespeople', to: '/guides/finding-reliable-tradespeople-montenegro' as const },
];

const LOCATIONS = [
  { label: 'Tivat & Kotor Bay', to: '/locations/tivat-kotor-bay-relocation' as const },
  { label: 'Budva Riviera', to: '/locations/budva-riviera-relocation' as const },
  { label: 'Podgorica', to: '/locations/podgorica-relocation' as const },
  { label: 'Kolasin', to: '/locations/kolasin-relocation' as const },
  { label: 'Danilovgrad', to: '/locations/danilovgrad-relocation' as const },
  { label: 'Bar & Ulcinj', to: '/locations/bar-ulcinj-relocation' as const },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const { openBooking } = useSiteChrome();
  const [openMenu, setOpenMenu] = useState<'guides' | 'locations' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGuides, setMobileGuides] = useState(false);
  const [mobileLocations, setMobileLocations] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [mobileOpen]);

  const isActive = (prefix: string) => prefix === '/' ? pathname === '/' : pathname.startsWith(prefix);

  return (
    <header className="site-header h-[72px] bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#132226]/10">
      <div className="page-width site-header-inner">
        <Link to="/" className="site-brand" aria-label="Montenegro Landing Pad home">
          <img src={publicUrl('/logo.svg')} alt="" aria-hidden="true" className="site-brand-mark" />
          <span className="site-brand-name">Montenegro Landing Pad</span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          <div className="site-nav-item">
            <Link to="/" className={`site-nav-link ${isActive('/') ? 'is-active' : ''}`}>Overview</Link>
          </div>

          <div className="site-nav-item" onMouseEnter={() => setOpenMenu('guides')} onMouseLeave={() => setOpenMenu(null)}>
            <button type="button" className={`site-nav-link ${isActive('/guides') ? 'is-active' : ''}`} aria-expanded={openMenu === 'guides'} onClick={() => setOpenMenu(openMenu === 'guides' ? null : 'guides')}>
              Guides <ChevronDown size={12} />
            </button>
            {openMenu === 'guides' && (
              <div className="site-dropdown site-dropdown-guides" onMouseEnter={() => setOpenMenu('guides')}>
                <div className="site-dropdown-grid">
                  {GUIDE_GROUPS.map(group => (
                    <div key={group.label}>
                      <span className="eyebrow">{group.label}</span>
                      <div className="site-dropdown-links">
                        {group.links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="site-dropdown-foot">
                  <Link to="/guides">View all guides <ArrowRight size={13}/></Link>
                  <Link to="/resources/montenegro-expat-glossary">Expat glossary <ArrowRight size={13}/></Link>
                </div>
              </div>
            )}
          </div>

          <div className="site-nav-item" onMouseEnter={() => setOpenMenu('locations')} onMouseLeave={() => setOpenMenu(null)}>
            <button type="button" className={`site-nav-link ${isActive('/locations') ? 'is-active' : ''}`} aria-expanded={openMenu === 'locations'} onClick={() => setOpenMenu(openMenu === 'locations' ? null : 'locations')}>
              Locations <ChevronDown size={12} />
            </button>
            {openMenu === 'locations' && (
              <div className="site-dropdown site-dropdown-locations" onMouseEnter={() => setOpenMenu('locations')}>
                <div className="site-dropdown-columns">
                  {LOCATIONS.map(location => <Link key={location.to} to={location.to}>{location.label}</Link>)}
                </div>
                <div className="site-dropdown-foot">
                  <Link to="/locations">All hubs <ArrowRight size={13}/></Link>
                </div>
              </div>
            )}
          </div>

          <div className="site-nav-item">
            <Link to="/services/property-watch-and-maintenance" className={`site-nav-link ${isActive('/services') ? 'is-active' : ''}`}>Property Watch</Link>
          </div>
          <div className="site-nav-item">
            <Link to="/about/our-29-month-montenegro-story" className={`site-nav-link ${isActive('/about') ? 'is-active' : ''}`}>Our story</Link>
          </div>
        </nav>

        <div className="site-header-right">
          <Button variant="editorial" className="site-header-cta" onClick={() => openBooking()}>Check availability <ArrowUpRight strokeWidth={1.5}/></Button>
          <button type="button" className="site-menu-trigger" aria-expanded={mobileOpen} aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} strokeWidth={1.5}/></button>
        </div>
      </div>

      {mobileOpen && (
        <div className="site-mobile-shell">
          <button type="button" className="site-mobile-overlay" aria-label="Close menu" onClick={() => setMobileOpen(false)} />
          <div className="site-mobile-panel">
            <div className="site-mobile-top">
              <span className="site-brand-name">Montenegro Landing Pad</span>
              <button type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={20} strokeWidth={1.5}/></button>
            </div>
            <div className="site-mobile-links">
              <Link to="/" onClick={() => setMobileOpen(false)}>Overview</Link>
              <button type="button" className="site-mobile-accordion-trigger" aria-expanded={mobileGuides} onClick={() => setMobileGuides(!mobileGuides)}>Guides <ChevronDown size={14}/></button>
              {mobileGuides && (
                <div className="site-mobile-accordion">
                  {MOBILE_GUIDE_LINKS.map(link => <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}>{link.label}</Link>)}
                  <Link to="/guides" onClick={() => setMobileOpen(false)}>View all guides</Link>
                  <Link to="/resources/montenegro-expat-glossary" onClick={() => setMobileOpen(false)}>Expat glossary</Link>
                </div>
              )}
              <button type="button" className="site-mobile-accordion-trigger" aria-expanded={mobileLocations} onClick={() => setMobileLocations(!mobileLocations)}>Locations <ChevronDown size={14}/></button>
              {mobileLocations && (
                <div className="site-mobile-accordion">
                  {LOCATIONS.map(location => <Link key={location.to} to={location.to} onClick={() => setMobileOpen(false)}>{location.label}</Link>)}
                  <Link to="/locations" onClick={() => setMobileOpen(false)}>All hubs</Link>
                </div>
              )}
              <Link to="/services/property-watch-and-maintenance" onClick={() => setMobileOpen(false)}>Property Watch</Link>
              <Link to="/about/our-29-month-montenegro-story" onClick={() => setMobileOpen(false)}>Our story</Link>
            </div>
            <Button variant="editorial" className="site-mobile-cta" onClick={() => { setMobileOpen(false); openBooking(); }}>Check availability <ArrowUpRight/></Button>
          </div>
        </div>
      )}
    </header>
  );
}

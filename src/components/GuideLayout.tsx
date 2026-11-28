import type { ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { CHECKLIST_NAME } from '@/config/siteConfig';
import { useSiteChrome } from './SiteChrome';
import { HUBS } from '@/lib/arrival';

export type GuideFaq = { question: string; answer: string };

export function faqJsonLd(faqs: GuideFaq[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  });
}

const SECTIONS = [
  { prefix: '/guides', label: 'Guides', to: '/guides' },
  { prefix: '/locations', label: 'Locations', to: '/locations' },
  { prefix: '/services', label: 'Services', to: '/services/property-watch-and-maintenance' },
  { prefix: '/about', label: 'About', to: '/about/our-29-month-montenegro-story' },
  { prefix: '/resources', label: 'Resources', to: '/resources/montenegro-expat-glossary' },
] as const;

const RELATED = {
  residency: [
    { to: '/guides/montenegro-residency-routes-2026-2027', label: 'Residency routes 2026' },
    { to: '/guides/bank-account-and-residency-catch-22', label: 'Bank & residency Catch-22' },
    { to: '/guides/apostilles-and-court-translators-montenegro', label: 'Apostilles & translators' },
    { to: '/guides/moving-to-montenegro-from-uk-us-eu', label: 'From the UK, US or EU' },
    { to: '/guides/montenegro-private-healthcare-and-insurance', label: 'Healthcare & insurance' },
    { to: '/guides/moving-to-montenegro-checklist', label: 'Your first 30 days' },
  ],
  rentals: [
    { to: '/guides/renting-apartment-montenegro-long-term', label: 'Long-term renting guide' },
    { to: '/guides/cost-of-living-montenegro-2026', label: 'Cost of living 2026' },
    { to: '/guides/buying-a-car-and-driving-in-montenegro', label: 'Buying a car & driving' },
    { to: '/guides/moving-to-montenegro-with-family-and-pets', label: 'Moving with family & pets' },
    { to: '/locations', label: 'All location guides' },
  ],
  operations: [
    { to: '/guides/moving-to-montenegro-checklist', label: 'Your first 30 days' },
    { to: '/guides/white-card-bijeli-karton-registration', label: 'White Card registration' },
    { to: '/guides/montenegro-utilities-epcg-water-internet', label: 'Utilities & fiber internet' },
    { to: '/guides/montenegro-sim-esim-and-local-apps', label: 'SIM cards & local apps' },
    { to: '/guides/finding-reliable-tradespeople-montenegro', label: 'Finding reliable tradespeople' },
    { to: '/services/property-watch-and-maintenance', label: 'Property Watch' },
  ],
  locations: [
    { to: '/locations', label: 'All location guides' },
    { to: '/locations/tivat-kotor-bay-relocation', label: 'Tivat & Kotor Bay' },
    { to: '/locations/budva-riviera-relocation', label: 'Budva Riviera' },
    { to: '/locations/podgorica-relocation', label: 'Podgorica' },
    { to: '/locations/kolasin-relocation', label: 'Kolasin' },
    { to: '/locations/danilovgrad-relocation', label: 'Danilovgrad' },
    { to: '/locations/bar-ulcinj-relocation', label: 'Bar & Ulcinj' },
  ],
  general: [
    { to: '/guides/montenegro-relocation-concierge-vs-law-firm', label: 'Concierge vs. law firm' },
    { to: '/guides/moving-to-montenegro-checklist', label: 'Your first 30 days' },
    { to: '/guides/cost-of-living-montenegro-2026', label: 'Cost of living 2026' },
    { to: '/locations', label: 'All location guides' },
    { to: '/resources/montenegro-expat-glossary', label: 'Expat glossary' },
  ],
};

function relatedFor(pathname: string) {
  if (pathname.startsWith('/locations')) return RELATED.locations;
  if (/residency|bank|apostille|uk-us|healthcare/.test(pathname)) return RELATED.residency;
  if (/rent|cost|car|family/.test(pathname)) return RELATED.rentals;
  if (/white-card|utilities|sim|tradespeople|checklist|property-watch|story|glossary/.test(pathname)) return RELATED.operations;
  return RELATED.general;
}

export function GuideLayout({
  title,
  summary,
  faqs,
  bottomCta,
  heroImage,
  bookingHub,
  checklistModal = false,
  children,
}: {
  breadcrumb?: string;
  eyebrow?: string;
  title: string;
  summary: string;
  faqs: GuideFaq[];
  bottomCta?: ReactNode;
  heroImage?: { src: string; alt: string; caption?: string };
  bookingHub?: typeof HUBS[number];
  bookingDrawer?: boolean;
  checklistModal?: boolean;
  sectionHref?: string;
  sectionLabel?: string;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const { openBooking, openChecklist } = useSiteChrome();
  const section = SECTIONS.find(item => pathname.startsWith(item.prefix));
  const isIndex = Boolean(section && (pathname === section.prefix || pathname === `${section.prefix}/`));
  const related = relatedFor(pathname).filter(link => link.to !== pathname).slice(0, 5);

  return (
    <div className="guide-page">
      <main className="guide-main page-width">
        <div className="guide-grid">
          <article className="guide-article">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              {section && <><span>/</span><Link to={section.to}>{section.label}</Link></>}
              {section && !isIndex && <><span>/</span><span>{title}</span></>}
            </nav>
            <span className="eyebrow guide-eyebrow">{section?.label ?? 'Field notes'}</span>
            <h1 className="guide-title">{title}</h1>
            <p className="guide-updated">Last updated: November 2026</p>
            <div className="guide-summary"><p>{summary}</p></div>
            {heroImage && (
              <figure className="guide-hero-image">
                <img src={heroImage.src} alt={heroImage.alt} className="aspect-[21/9] w-full rounded-sm object-cover" />
                {heroImage.caption && <figcaption>{heroImage.caption}</figcaption>}
              </figure>
            )}
            {children}
            <section className="guide-faq"><h2>Frequently asked questions</h2>{faqs.map(faq => <div className="guide-faq-item" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
            {bottomCta}
            <div className="guide-mobile-cta"><p>Skip the trial and error.</p><Button variant="editorial" className="header-cta" onClick={() => openBooking(bookingHub)}>Check arrival availability <ArrowUpRight/></Button></div>
          </article>

          <aside className="guide-sidebar">
            <div className="guide-sidebar-card">
              <span className="eyebrow">A faster way to land</span>
              <h2>Skip the trial and error.</h2>
              <p>Fixed-price arrival support, 5+ verified viewings in 72 hours, and vetted local handoffs.</p>
              <Button variant="editorial" className="guide-sidebar-cta" onClick={() => openBooking(bookingHub)}>Check arrival availability <ArrowUpRight/></Button>
              <button type="button" className="guide-sidebar-link" onClick={openChecklist}>{CHECKLIST_NAME} <ArrowRight/></button>
            </div>
            <div className="guide-sidebar-links"><span className="eyebrow">Keep reading</span>{related.map(link => <Link key={link.to} to={link.to} className={pathname === link.to ? 'is-active' : ''}>{link.label}</Link>)}</div>
          </aside>
        </div>
      </main>
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BookingDrawer, ChecklistModal } from './booking-drawer';
import { Button } from './ui/button';
import { CHECKLIST_NAME, homeUrl } from '@/config/siteConfig';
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

export function GuideLayout({
  breadcrumb,
  eyebrow,
  title,
  summary,
  faqs,
  bottomCta,
  bookingHub,
  bookingDrawer = false,
  checklistModal = false,
  sectionHref = '/guides',
  sectionLabel = 'Guides',
  children,
}: {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  summary: string;
  faqs: GuideFaq[];
  bottomCta?: ReactNode;
  bookingHub?: typeof HUBS[number];
  bookingDrawer?: boolean;
  checklistModal?: boolean;
  sectionHref?: '/guides' | '/locations';
  sectionLabel?: string;
  children: ReactNode;
}) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const usesLocalBooking = Boolean(bookingHub || bookingDrawer);
  const availabilityCta = usesLocalBooking ? (
    <Button variant="editorial" className="guide-sidebar-cta" onClick={() => setBookingOpen(true)}>Check arrival availability <ArrowUpRight/></Button>
  ) : (
    <Button variant="editorial" className="guide-sidebar-cta" asChild><a href={homeUrl('?booking=1')}>Check arrival availability <ArrowUpRight/></a></Button>
  );
  const mobileCta = usesLocalBooking ? (
    <Button variant="editorial" className="header-cta" onClick={() => setBookingOpen(true)}>Check arrival availability <ArrowUpRight/></Button>
  ) : (
    <Button variant="editorial" className="header-cta" asChild><a href={homeUrl('?booking=1')}>Check arrival availability <ArrowUpRight/></a></Button>
  );

  return (
    <div className="guide-page">
      <header className="guide-header">
        <div className="page-width guide-header-inner">
          <Link to="/" className="wordmark" aria-label="Montenegro Landing Pad home"><span className="brand-symbol"><BrandLogo size={32}/></span><span className="brand-name">MONTENEGRO<span>LANDING PAD</span></span></Link>
          <nav className="guide-nav" aria-label="Main navigation"><Link to="/">Home</Link><Link to="/guides">Guides</Link><Link to="/locations">Locations</Link><a href={homeUrl('?booking=1')}>Availability</a></nav>
        </div>
      </header>

      <main className="guide-main page-width">
        <div className="guide-grid">
          <article className="guide-article">
            <nav className="guide-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to={sectionHref}>{sectionLabel}</Link><span>/</span><span>{breadcrumb}</span></nav>
            <span className="eyebrow guide-eyebrow">{eyebrow}</span>
            <h1 className="guide-title">{title}</h1>
            <p className="guide-updated">Last updated: November 2026</p>
            <div className="guide-summary"><p>{summary}</p></div>
            {children}
            <section className="guide-faq"><h2>Frequently asked questions</h2>{faqs.map(faq => <div className="guide-faq-item" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section>
            {bottomCta}
            <div className="guide-mobile-cta"><p>Skip the trial and error.</p>{mobileCta}</div>
          </article>

          <aside className="guide-sidebar">
            <div className="guide-sidebar-card">
              <span className="eyebrow">A faster way to land</span>
              <h2>Skip the trial and error.</h2>
              <p>Fixed-price arrival support, 5+ verified viewings in 72 hours, and vetted local handoffs.</p>
              {availabilityCta}
              {checklistModal ? <button type="button" className="guide-sidebar-link" onClick={() => setChecklistOpen(true)}>{CHECKLIST_NAME} <ArrowRight/></button> : <a className="guide-sidebar-link" href={homeUrl('?checklist=1')}>{CHECKLIST_NAME} <ArrowRight/></a>}
            </div>
            <div className="guide-sidebar-links"><span className="eyebrow">Keep reading</span><Link to="/locations">All location guides</Link><Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm</Link><Link to="/guides/bank-account-and-residency-catch-22">Bank account and residency</Link><Link to="/guides/montenegro-residency-routes-2026-2027">Residency routes</Link><Link to="/guides/renting-apartment-montenegro-long-term">Renting long term</Link><Link to="/guides/cost-of-living-montenegro-2026">Cost of living in 2026</Link><Link to="/guides/moving-to-montenegro-checklist">Your first 30 days</Link><Link to="/guides/white-card-bijeli-karton-registration">White Card registration</Link><Link to="/guides/montenegro-utilities-epcg-water-internet">Utilities and fiber</Link><Link to="/guides/montenegro-sim-esim-and-local-apps">SIM cards and apps</Link><Link to="/services/property-watch-and-maintenance">Property Watch</Link><Link to="/resources/montenegro-expat-glossary">Expat glossary</Link><Link to="/about/our-29-month-montenegro-story">Our story</Link></div>
          </aside>
        </div>
      </main>

      <footer className="guide-footer"><div className="page-width guide-footer-inner"><Link to="/" className="wordmark"><span className="brand-symbol"><BrandLogo size={32}/></span><span className="brand-name">MONTENEGRO<span>LANDING PAD</span></span></Link><nav aria-label="Footer navigation"><Link to="/">Home</Link><Link to="/guides">Guides</Link><Link to="/locations">Locations</Link><Link to="/services/property-watch-and-maintenance">Services</Link><Link to="/about/our-29-month-montenegro-story">About</Link><Link to="/resources/montenegro-expat-glossary">Glossary</Link><a href={homeUrl('?booking=1')}>Availability</a></nav><span>© {new Date().getFullYear()} Montenegro Landing Pad. A softer landing, nationwide.</span></div></footer>
      {usesLocalBooking && (bookingHub
        ? <BookingDrawer open={bookingOpen} onOpenChange={setBookingOpen} initialHub={bookingHub} />
        : <BookingDrawer open={bookingOpen} onOpenChange={setBookingOpen} />)}
      {checklistModal && <ChecklistModal open={checklistOpen} onOpenChange={setChecklistOpen} />}
    </div>
  );
}

import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Home, MapPin, Mountain, Plane, ShieldCheck, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookingDrawer, ChecklistModal } from '@/components/booking-drawer';
import { HUBS, OFFER, type PACKAGES } from '@/lib/arrival';
import { waLink } from '@/components/booking-drawer';
import { FOUNDER_NAME, FOUNDER_PHOTO_URL } from '@/config/siteConfig';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Montenegro Landing Pad | Your arrival, thoughtfully handled' }, { name: 'description', content: 'Nationwide arrival concierge in Montenegro. Verified apartment viewings, airport pickup, SIM setup and lawyer and bank handoffs in 14 days. Founding beta €599.' }, { property: 'og:title', content: 'Montenegro Landing Pad | Your next chapter starts here' }, { property: 'og:description', content: 'Land with a verified home, an active SIM and a clear settling-in plan. Serving Tivat, Kotor, Budva, Podgorica and Bar.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Index,
});

export function Wordmark() {
  return <Link to="/" className="wordmark"><span className="brand-symbol"><Mountain size={22} strokeWidth={1.1}/></span><span className="brand-name">MONTENEGRO<span>LANDING PAD</span></span></Link>;
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: reduced ? 0 : .6, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

const CITY_DATA = [
  { transfer: '10–25 minutes', airport: 'From Tivat Airport (TIV). TGD: 90–120 min.', rent: '€400–€900 / month', rentNote: '1BR €400–€650 · 2BR €600–€900', fiber: 'Connected by the bay', fiberNote: 'Telekom, ONE & m:tel. Verify fiber at the exact address; old-town buildings vary.' },
  { transfer: '30–45 minutes', airport: 'From Tivat Airport (TIV). TGD: 60–80 min.', rent: '€350–€900 / month', rentNote: '1BR €350–€600 · 2BR €550–€900', fiber: 'Year-round, not seasonal', fiberNote: 'Telekom, ONE & m:tel. Check year-round service and summer lease clauses.' },
  { transfer: '15–25 minutes', airport: 'From Podgorica Airport (TGD). TIV: 90–120 min.', rent: '€250–€700 / month', rentNote: '1BR €250–€450 · 2BR €400–€700', fiber: 'The practical capital', fiberNote: 'Telekom, ONE & m:tel. Broad urban fiber coverage; confirm installation lead times.' },
  { transfer: '45–60 minutes', airport: 'From Podgorica Airport (TGD). TIV: 60–90 min.', rent: '€300–€750 / month', rentNote: '1BR €300–€500 · 2BR €450–€750', fiber: 'A quieter coastal base', fiberNote: 'Telekom, ONE & m:tel. Strong town-center options; hillside properties need checks.' },
];

const FASCINATIONS = [
  'The sneaky 4-word clause in coastal leases that lets landlords evict you on June 1st—and how we stop it cold.',
  'Why walking into a bank on Day 2 triggers rejection—and the exact 3-step sequence that works.',
  'The €1/night White Card slip 40% of private hosts forget to file (and why missing it stalls residency).',
  'How to get an honest plumber or AC tech in 4 hours at local prices—without speaking Montenegrin.',
];

const VALUES = [
  ['Pre-Arrival “Catch-22” Document Audit', 300], ['Day-1 Airport Pickup, Bridge Stay Curation & SIM/eSIM', 300], ['72-Hour “No-Scam” Apartment Sprint — 5–8 verified listings + bilingual lease checklist', 600], ['Bank & Residency Fast-Track — warm handoff to vetted lawyer/accountant', 500], ['90-Day “Local Price” Majstor Shield + 1 free dispatch', 250], ['Montenegro Cost & Survival Vault', 150],
] as const;

const FAQS = [
  ['Do you guarantee residency or bank accounts?', 'No. Decisions belong to the authorities and banks. We coordinate your document sequence and introduce vetted licensed lawyers and accountants. Our guarantee covers verified viewings and errors caused by an incomplete checklist—not legal or bank approval.'],
  ['How do third-party costs work?', 'Your concierge fee covers coordination. Rent, deposits, hotels, SIM plans, licensed lawyer fees and other provider charges are paid directly to the providers. We are a practical settling-in coordinator, not a law firm or real-estate agency.'],
  ['Why the €599 founding beta?', 'The first 5 clients receive the founding beta price of €599, normally €1,490, in exchange for honest feedback. We take on a maximum of 2 arrivals per week to give each move our full attention.'],
  ['Which cities do you cover?', 'We cover Montenegro nationwide, including Tivat, Kotor, Budva, Podgorica and Bar. Your plan is tailored to your arrival airport and chosen hub.'],
];

const TIMELINE = [
  { label: '01 · DAY 1', body: 'Airport pickup, local SIM & 24h White Card registration.' },
  { label: '02 · DAYS 2–4', body: '5+ pre-vetted, scam-free apartment viewings.' },
  { label: '03 · DAYS 5–14', body: 'Lease review, lawyer/bank handoff, fiber & majstori setup.' },
];

function Index() {
  const [booking, setBooking] = useState(false);
  const [checklist, setChecklist] = useState(false);
  const [city, setCity] = useState(0);
  const [bookPkg, setBookPkg] = useState<typeof PACKAGES[number]>('beta');
  const reduced = useReducedMotion();
  const context = CITY_DATA[city] ?? CITY_DATA[0];
  const cta = (pkg: typeof PACKAGES[number] = 'beta') => { setBookPkg(pkg); setBooking(true); };

  return <>
    <header className="site-header"><div className="page-width header-inner"><Wordmark/><div className="header-right"><span className="cap-status"><span className="status-dot"/>2 Arrivals / Week Cap</span><Button variant="editorial" className="header-cta" onClick={() => cta()}>Check Arrival Availability <ArrowUpRight strokeWidth={1.5}/></Button></div></div></header>

    <main>
      <section className="hero page-width">
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <span className="eyebrow">Nationwide arrival concierge · Tivat · Budva · Kotor · Podgorica</span>
            <h1>Land in Montenegro<br/>With a Verified Home,<br/>Active SIM & Bank<br/>Pipeline <em>in 14 Days.</em></h1>
            <p className="hero-lede">Skip the WhatsApp ghosting, summer-eviction lease traps, and MUP confusion. We handle your airport pickup, 5+ verified apartment viewings in 72 hours, and warm handoffs to vetted Montenegrin lawyers and majstori.</p>
            <Button variant="editorial" className="hero-cta" onClick={() => cta()}>Claim Your Founding Beta Spot — €599 ↗</Button>
            <p className="hero-fineprint">Normally €1,490 · 3 of 5 Beta Spots Left for Nov/Dec</p>
            <button type="button" className="text-link" onClick={() => setChecklist(true)}>Download Free Pre-Arrival Checklist →</button>
          </Reveal>
          <Reveal className="hero-visual">
            <figure className="hero-figure">
              <img className="hero-photo" src="/montenegro-coast.jpg" alt="Sunlit stone waterfront and terracotta roofs in Perast on Montenegro’s Bay of Kotor" fetchPriority="high"/>
              <figcaption className="photo-caption">01 / PERAST, BAY OF KOTOR</figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="hero-bottom"><span className="hero-bottom-label">ONE LOCAL PARTNER. ALL OF MONTENEGRO.</span><div className="hero-cities">{['Tivat', 'Kotor', 'Budva', 'Podgorica', 'Bar'].map(cityName => <span key={cityName}><MapPin size={13} strokeWidth={1.3}/>{cityName}</span>)}</div></div>
      </section>

      <section className="timeline page-width" aria-label="The 14-day arrival timeline">
        {TIMELINE.map(step => <div className="timeline-item" key={step.label}><span className="timeline-label">{step.label}</span><p>{step.body}</p></div>)}
      </section>

      <section className="dark-band"><div className="page-width">
        <Reveal className="narrative-column">
          <span className="eyebrow">The first week shouldn’t cost you a month</span>
          <h2 className="section-title">Why Most Newcomers<br/>Lose Their First Month</h2>
          <p className="narrative">Picture landing at Tivat or Podgorica at 9:30 PM with two suitcases and a dead phone. Your host hasn’t replied on WhatsApp in four hours. Tomorrow morning, the 24-hour ‘White Card’ registration clock starts ticking—miss it and face a €60–€600 border fine. Meanwhile, banks ask for residency before opening an account, and coastal landlords slip in June 1st summer-eviction clauses.</p>
        </Reveal>
        <Reveal className="fascinations">{FASCINATIONS.map((text, i) => <div key={text} className="fascination"><span className="fascination-number">0{i + 1}</span><p>{text}</p></div>)}</Reveal>
      </div></section>

      <section className="section page-width hubs">
        <Reveal>
          <div className="section-head"><div><span className="eyebrow">Different places. The same peace of mind.</span><h2 className="section-title">One Concierge. Every Major Hub.</h2></div><p className="section-note">The coast, the capital, or somewhere quieter.<br/>We meet you where your life is going.</p></div>
          <div className="city-tabs" role="tablist" aria-label="Montenegro city">{HUBS.map((hub, i) => <Button key={hub} variant={i === city ? 'selected' : 'choice'} className="city-tab" role="tab" aria-selected={i === city} onClick={() => setCity(i)}>{hub}</Button>)}</div>
          <AnimatePresence mode="wait"><motion.div className="city-panel" key={city} role="tabpanel" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .3 }}>
            <div className="city-stat"><span className="stat-label"><Plane size={14} strokeWidth={1.5}/>Airport to your doorstep</span><div className="stat-value">{context?.transfer}</div><p className="stat-note">{context?.airport}</p></div>
            <div className="city-stat"><span className="stat-label"><Home size={14} strokeWidth={1.5}/>Long-term rental benchmark</span><div className="stat-value">{context?.rent}</div><p className="stat-note">{context?.rentNote}<br/>Indicative ranges, not live quotes.</p></div>
            <div className="city-stat"><span className="stat-label"><Wifi size={14} strokeWidth={1.5}/>Your work-from-anywhere setup</span><div className="stat-value">{context?.fiber}</div><p className="stat-note">{context?.fiberNote}</p></div>
          </motion.div></AnimatePresence>
        </Reveal>
      </section>

      <section className="value-band"><div className="page-width value-stack">
        <Reveal className="section-intro"><span className="eyebrow">Everything between landing and living</span><h2 className="section-title">Not just an arrival.<br/>A proper beginning.</h2></Reveal>
        <Reveal className="callouts">
          <div className="callout"><p><strong>100% Conflict-Free Advisor:</strong> We never take secret landlord or contractor kickbacks. If an apartment has a bad contract or hidden flaw, we tell you to walk away.</p></div>
          <div className="callout"><p>Backed by our vetted local network: licensed Montenegrin attorneys, bilingual dispatchers, 6+ vetted majstori, and pre-screened landlords across 5 cities.</p></div>
        </Reveal>
        <Reveal>
          <div className="value-grid">{VALUES.map(([title, value], i) => <div className="value-item" key={title}><Check size={16} strokeWidth={1.5}/><div>{i > 3 && <span className="bonus">Included bonus</span>}<h3>{title}</h3></div><span className="value-amount">€{value} Value</span></div>)}</div>
          <div className="value-total"><span>Your complete settling-in stack</span><strong>€2,100+ in value</strong></div>
        </Reveal>
      </div></section>

      <section className="pricing-band"><div className="page-width pricing-wrap">
        <Reveal className="pricing-grid">
          <div className="price-box">
            <div className="price-top"><span className="eyebrow">Founding beta invitation</span><span className="price-badge">{OFFER.spotsLeft} of 5 Beta Spots Left for Nov/Dec</span></div>
            <div><div className="price">€599 <del>€1,490</del></div><p className="split-pay">Or €{OFFER.deposit} deposit today + €{OFFER.balance} after your first 5 verified viewings.</p><p className="price-sub">In exchange for honest feedback. One fee. A thoughtfully coordinated 14-day arrival.</p></div>
            <Button variant="editorial" className="price-cta" onClick={() => cta('beta')}>Claim Your Founding Beta Spot <ArrowUpRight/></Button>
          </div>
          <div className="price-box">
            <div className="price-top"><span className="eyebrow">For families & executives</span><span className="price-badge">White-glove, 90 days</span></div>
            <div><div className="price">€1,290 <del>€3,490</del></div><p className="price-sub">All 6 Landing Pad items, plus:</p><ul className="exec-list exec-included">{VALUES.map(([title]) => <li key={title}><Check size={14} strokeWidth={1.5}/>{title}</li>)}</ul><p className="price-sub">And for families and executives:</p><ul className="exec-list">{['School & pediatrician introductions', 'Car rental/purchase coordination', 'Full utility handover', '90 days of priority WhatsApp concierge'].map(x => <li key={x}><Check size={14} strokeWidth={1.5}/>{x}</li>)}</ul></div>
            <Button variant="editorial" className="price-cta" onClick={() => cta('executive')}>Request Executive & Family <ArrowUpRight/></Button>
          </div>
        </Reveal>
        <Reveal className="guarantee"><ShieldCheck size={20} strokeWidth={1.5}/><h3>The 72-Hour Viewing & Zero-Error Guarantee</h3><p>If we don’t get you inside 5+ verified apartments within 72 hours of kickoff—or if you miss a step due to an incomplete checklist—we refund 100% of your fee and cover up to €300 in extra bridge accommodation.</p></Reveal>
        <p className="legal">We are a practical settling-in coordinator, not a law firm or real-estate agency. Direct rent, hotel, and licensed lawyer fees are paid directly to providers.</p>
      </div></section>

      <section className="founder-strip page-width"><Reveal className="founder-inner">
        {FOUNDER_PHOTO_URL ? <img className="founder-portrait" src={FOUNDER_PHOTO_URL} alt={FOUNDER_NAME}/> : <div className="founder-portrait founder-monogram" aria-label="Founder portrait placeholder">MLP</div>}
        <div><span className="eyebrow">Who’s behind this</span><h2 className="founder-name">{FOUNDER_NAME}</h2><p className="founder-note">Why I built Montenegro Landing Pad: After watching too many newcomers lose weeks to WhatsApp ghosting, White Card fines, and June 1st lease traps, I partnered with vetted local lawyers and majstori to make your first 14 days effortless.</p></div>
      </Reveal></section>

      <section className="section page-width faq-layout"><Reveal>
        <span className="eyebrow">A few things, clearly answered</span><h2 className="section-title">Before you<br/>make the move.</h2><p className="section-note">A clear plan starts with clear expectations.</p>
      </Reveal><Reveal><Accordion type="single" collapsible>{FAQS.map(([question, answer], i) => <AccordionItem key={question} value={`faq-${i}`}><AccordionTrigger className="faq-question">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal></section>

      <section className="page-width hvco-wrap"><Reveal className="hvco"><div><h2 className="hvco-title">Not Landing for 60+ Days?</h2><p className="hvco-copy">Grab our Free 1-Page Pre-Arrival Sequence Checklist—avoid the €600 White Card border fine, bank Catch-22, and June 1st lease trap.</p></div><Button variant="editorial" className="header-cta hvco-cta" onClick={() => setChecklist(true)}>Send Me the Free Checklist →</Button></Reveal></section>
    </main>

    <footer className="footer"><div className="page-width"><div className="footer-top"><Wordmark/><Button variant="editorial" className="header-cta" onClick={() => cta()}>Your next chapter starts here <ArrowUpRight/></Button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Montenegro Landing Pad. A softer landing, nationwide.</span><div className="footer-links"><a href={waLink("Hi, I'm planning a move to Montenegro and have a question about the Landing Pad.")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight className="inline" size={10}/></a><span>Tivat · Kotor · Budva · Podgorica · Bar</span></div></div></div></footer>
    <BookingDrawer key={bookPkg} pkg={bookPkg} open={booking} onOpenChange={setBooking}/>
    <ChecklistModal open={checklist} onOpenChange={setChecklist}/>
  </>;
}

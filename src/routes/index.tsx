import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Home, MapPin, Plane, ShieldCheck, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookingDrawer, ChecklistModal } from '@/components/booking-drawer';
import { faqJsonLd, type GuideFaq } from '@/components/GuideLayout';
import { HUBS, OFFER, type PACKAGES } from '@/lib/arrival';
import { waLink } from '@/components/booking-drawer';
import { CHECKLIST_NAME, FOUNDER_PHOTO_URL, SITE_URL, publicUrl } from '@/config/siteConfig';
import { BrandLogo } from '@/components/BrandLogo';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Montenegro Landing Pad | Your arrival, thoughtfully handled' },
      { name: 'description', content: 'Nationwide arrival concierge in Montenegro. Verified apartment viewings, airport pickup, SIM setup and lawyer and bank handoffs in 14 days. Founding beta €599.' },
      { property: 'og:title', content: 'Montenegro Landing Pad | Your next chapter starts here' },
      { property: 'og:description', content: 'Land with a verified home, an active SIM and a clear settling-in plan. Serving Tivat, Kotor, Budva, Podgorica, Danilovgrad, Kolašin and Bar.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: SITE_URL }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(HOME_FAQS) }],
  }), component: Index,
});

export function Wordmark() {
  return <Link to="/" className="wordmark"><span className="brand-symbol"><BrandLogo size={32}/></span><span className="brand-name">MONTENEGRO<span>LANDING PAD</span></span></Link>;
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
  { transfer: '25–65 minutes', airport: 'Danilovgrad ~25 min from TGD; Kolašin ~65 min. TIV: 120–150 min.', rent: '€250–€650 / month', rentNote: '1BR €250–€400 · 2BR €400–€650', fiber: 'Winter-ready heating & fiber', fiberNote: 'Confirm year-round fiber, reliable heating and winter road access in mountain apartments.' },
];

const CITY_GUIDES = [
  [{ label: 'Tivat and Kotor Bay', href: '/locations/tivat-kotor-bay-relocation' as const }],
  [{ label: 'Budva Riviera', href: '/locations/budva-riviera-relocation' as const }],
  [{ label: 'Podgorica', href: '/locations/podgorica-relocation' as const }],
  [{ label: 'Bar and Ulcinj', href: '/locations/bar-ulcinj-relocation' as const }],
  [
    { label: 'Kolašin', href: '/locations/kolasin-relocation' as const },
    { label: 'Danilovgrad', href: '/locations/danilovgrad-relocation' as const },
  ],
];

const FASCINATIONS = [
  'The sneaky 4-word clause in coastal leases that lets landlords evict you on June 1st, and how we stop it cold.',
  'Why walking into a bank on day 2 triggers rejection, and the exact 3-step sequence that works.',
  'The €1/night White Card slip 40% of private hosts forget to file (and why missing it stalls residency).',
  'How to get an honest plumber or AC tech in 4 hours at local prices, without speaking Montenegrin.',
];

const VOICES = [
  { quote: `Opening an account requires residency but residency cannot be gotten without a bank account - go figure, staff just shrug and move you along.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1itf14n/were_moving_to_montenegro_probably/' },
  { quote: `You might as well get kicked off on short notice for summer months because your landlord decides to rent to tourists, or they'll offer you to pay the tourist rate, no matter what your contract says.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1itf14n/were_moving_to_montenegro_probably/' },
  { quote: `Things don't work here. And when they don't work, it's hard to know who to call. "Ask a friend" is pretty much the system for everything. Nobody manages or updates google, so you have to find things on your own - electricians, lawyers, plumbers, administration.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1m2p98k/considering_moving_to_montenegro/' },
  { quote: `Nobody will give you a quote/ quote the wrong products/ deliver the wrong products/ ghost you after saying yes / turn up and demand more money etc.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1itf14n/were_moving_to_montenegro_probably/' },
  { quote: `Montenegro is a country where who you know matters more than what you know or what the law says... So, if you don't have any connections when you move to the country, then I recommend paying for them.`, source: 'Kate in Montenegro', url: 'https://kateinmontenegro.com/moving-to-montenegro/' },
  { quote: `Bureaucracy is stuck in the 1980s and a lot of things are still done on paper (you should see the eight feet high stacks of paper in the courts and notary offices).`, source: 'Kate in Montenegro', url: 'https://kateinmontenegro.com/moving-to-montenegro/' },
  { quote: `You wait 3 hours just to submit a form, then another 10 working days for it to be processed, and then another 3 hours in line to collect it.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1msurdj/what_makes_daily_life_in_montenegro_harder_than/' },
  { quote: `There's no "hard" list of documents you have to provide. Basically, every MUP (the place where you apply, decides for themselves).`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1ejzimj/i_need_advice_regarding_digital_nomad_visa_in/' },
  { quote: `Even at the MUP, the officer dealing with foreigners most likely won't speak English.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1soygpc/where_would_you_recommend_a_foreigner_to_live_in/' },
  { quote: `If you're a foreigner – it is mandatory and something you cannot do by yourself. Buy a Car? Get a translator. Buy a House? Hire a Translator. Sign a Contract? A translator is needed.`, source: 'Two Monkeys Travel Group', url: 'https://twomonkeystravelgroup.com/cons-living-in-montenegro/' },
];

const VOICE_TABS = [
  { label: 'Banking & MUP', count: 4, indices: [0, 6, 7, 8] },
  { label: 'Rentals & Landlords', count: 3, indices: [1, 4, 5] },
  { label: 'Tradespeople & Paperwork', count: 3, indices: [2, 3, 9] },
];

const VALUES = [
  ['Pre-arrival “Catch-22” document audit', 300], ['Day-1 airport pickup, bridge stay and SIM/eSIM', 300], ['72-hour “No-Scam” apartment sprint: 5–8 verified listings and a bilingual lease checklist', 600], ['Bank and residency fast-track: warm handoff to a vetted lawyer or accountant', 500], ['90-day “Local Price” tradespeople shield: vetted plumbers, electricians and AC techs', 250], ['Montenegro cost and survival vault', 150],
] as const;

const FAQS = [
  ['Do you guarantee residency or bank accounts?', 'No. Decisions belong to the authorities and banks. We coordinate your document sequence and introduce vetted licensed lawyers and accountants. Our guarantee covers verified viewings and errors caused by an incomplete checklist, not legal or bank approval.'],
  ['How do third-party costs work?', 'Your concierge fee covers coordination. Rent, deposits, hotels, SIM plans, licensed lawyer fees and other provider charges are paid directly to the providers. We are a practical settling-in coordinator, not a law firm or real-estate agency.'],
  ['Why the €599 founding beta?', `The first 5 clients receive the founding beta price of €599, normally €1,490, in exchange for honest feedback. We take on a maximum of 2 arrivals per week to give each move our full attention. Unlike relocation agencies that hide fees behind 'custom quotes,' our Founding Beta is fixed at €599 (or €199 deposit today + €400 only after you walk 5+ verified apartments).`],
  ['Which cities do you cover?', 'We cover Montenegro nationwide: Tivat · Kotor · Budva · Podgorica · Danilovgrad · Kolašin · Bar (and surrounding areas). Your plan is tailored to your arrival airport and chosen hub.'],
  ['How does the €199 deposit and pre-arrival process work before I land?', 'Once you book and place the €199 deposit, we run your pre-arrival document audit immediately and begin pre-screening verified 12-month apartments 7–10 days before your flight. The remaining €400 balance is due only after you land and walk through at least 5 verified apartments in 72 hours.'],
  ['What happens if none of the first 5 apartments fit?', 'We refine your criteria immediately and run a second 48-hour viewing sprint at no extra charge. If we fail to get you inside 5 verified, non-scam listings matching your agreed brief within 72 hours of kickoff, our guarantee refunds 100% of your fee plus up to €300 toward extra bridge accommodation.'],
  ['Why hire you instead of a traditional real-estate agent or law firm?', `Traditional agents earn commissions from landlords, and law firms stop at paperwork. Because we have no physical storefront overhead and take zero landlord or contractor kickbacks, 100% of our loyalty sits with you, bridging the gap from airport touchdown to working fiber internet and vetted tradespeople. Lawyers file your MUP papers. We actually pick you up at Tivat or Podgorica, verify your White Card, walk 5+ apartments with you to stop June 1st eviction traps, set up fiber internet, and hand you 20+ vetted local tradespeople.`],
];

const HOME_FAQS: GuideFaq[] = FAQS.map(([question, answer]) => ({ question: question!, answer: answer! }));

const UPLIFT_VOICES = [
  { quote: `I am living here as a foreigner for 7 years already. People are awesome. Country is very beautiful and safe. Just learn some local language to A2 at least and you will be absolutely fine.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1wx4cgl/moving_to_montenegro_as_a_couple_and_im_already/' },
  { quote: `If you're poor the country has many issues, if you make anything near a western income then it's absolutely incredible here.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1msurdj/what_makes_daily_life_in_montenegro_harder_than/' },
  { quote: `I find Montenegro the ideal place if you are looking for peace of mind and good life and work balance compared to Western countries.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1itf14n/were_moving_to_montenegro_probably/' },
  { quote: `On the positive side, the country is very safe. There isn't much street crime that would make you feel insecure, as in some Western countries. If you have or plan to have children, they will be safe at school, on the streets, etc. Food is great.`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1itf14n/were_moving_to_montenegro_probably/' },
  { quote: `The natural beauty, low cost of living, business opportunities, meeting like minded people and living stress free.`, source: 'Tony & Lisa Edwards, British Expats', url: 'https://montenegrodigitalnomad.com/montenegro-blog/foreigners-living-montenegro-tony-lisa-edwards/' },
  { quote: `We are a very small country, so you will enjoy the easy rides from mountains to the sea!`, source: 'Reddit (r/montenegro)', url: 'https://www.reddit.com/r/montenegro/comments/1m2p98k/considering_moving_to_montenegro/' },
];

const BRIEF_TABS = [
  {
    label: 'Residency Routes (2026)',
    lead: 'Four primary temporary residency pathways:',
    bullets: [
      'Company or DOO formation',
      'Property ownership with at least €150,000 tax-assessed residential value',
      'Local employment',
      'Family reunification',
    ],
    note: 'Typical MUP processing takes 30–40 days, with mandatory annual renewals. EU, UK, US, CA, AU and CH citizens have a 90/180-day visa-free entry limit.',
  },
  {
    label: 'Banking & SEPA (2026)',
    lead: 'Montenegro became operationally SEPA-compliant in October 2025, dramatically lowering Euro transfer fees.',
    bullets: [
      'Major banks (CKB, NLB, Erste, Hipotekarna and Addiko) typically require a residence permit for resident accounts.',
      'Strict source-of-funds compliance checks apply.',
      'From May 2026, property deals of €10,000 or more must pass through a Montenegrin bank account.',
    ],
  },
  {
    label: 'Apostilles & Lease Rules',
    lead: 'Prepare these before you fly:',
    bullets: [
      'A recent criminal record certificate, less than 6 months old',
      'Marriage and birth certificates properly apostilled',
      'Court-appointed Montenegrin or Serbian translations completed locally',
      '24-hour Bijeli Karton (White Card) registration, roughly €1 per night, with a €60–€600 border exit fine',
      'Landlords must agree to sign and notarize a 12-month lease for MUP',
    ],
  },
  {
    label: 'Our Boundary vs. Lawyers',
    lead: 'A clear two-layer handoff:',
    bullets: [
      'Montenegro Landing Pad handles pre-arrival document readiness, airport pickup, bridge hotel, the 72-hour apartment sprint, White Card checks, SIM and fiber setup, and 20+ vetted tradespeople.',
      'Licensed independent Montenegrin attorneys and accountants handle MUP legal filings, tax structuring, and notarized contract drafting.',
    ],
  },
];

const NAV_SECTIONS = [
  { id: 'arrival', label: 'How it works' },
  { id: 'reality', label: 'The reality' },
  { id: 'hubs', label: 'Hub map' },
  { id: 'founder', label: 'Our story' },
  { id: 'voices', label: 'Real voices' },
  { id: 'brief', label: 'The brief' },
  { id: 'pricing', label: 'Pricing' },
];

const HERO_SLIDES = [
  { src: publicUrl('/hero-tivat.jpg'), label: 'Tivat, Bay of Kotor', alt: 'Sailboats and stone waterfront in Tivat on the Bay of Kotor' },
  { src: publicUrl('/hero-budva.jpg'), label: 'Budva Riviera', alt: 'Adriatic coastline and old town streets on the Budva Riviera' },
  { src: publicUrl('/hero-kotor.jpg'), label: 'Kotor, Bay of Kotor', alt: 'Stone alleys and terracotta roofs in Kotor old town' },
  { src: publicUrl('/hero-podgorica.jpg'), label: 'Podgorica', alt: 'Cityscape and modern streets in Podgorica' },
  { src: publicUrl('/hero-danilovgrad.jpg'), label: 'Danilovgrad', alt: 'Countryside and hills around Danilovgrad' },
  { src: publicUrl('/hero-kolasin.jpg'), label: 'Kolašin mountains', alt: 'Mountain forests and peaks around Kolašin' },
  { src: publicUrl('/hero-bar.jpg'), label: 'Bar and the coast', alt: 'Coastal landscape near Bar in Montenegro' },
];

const TIMELINE = [
  { label: '01 · Day 1', body: 'Airport pickup, check-in to your pre-arranged hotel or bridge stay, active local SIM, and 24-hour White Card registration.' },
  { label: '02 · Days 2–4', body: '5+ pre-vetted, scam-free apartment viewings.' },
  { label: '03 · Days 5–14', body: 'Lease review, lawyer/bank handoff, fiber and trusted local tradespeople setup.' },
];

function Index() {
  const [booking, setBooking] = useState(false);
  const [checklist, setChecklist] = useState(false);
  const [city, setCity] = useState(0);
  const [slide, setSlide] = useState(0);
  const [voiceTab, setVoiceTab] = useState(0);
  const [briefTab, setBriefTab] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookPkg, setBookPkg] = useState<typeof PACKAGES[number]>('beta');
  const reduced = useReducedMotion();
  const context = CITY_DATA[city] ?? CITY_DATA[0];
  const activeSlide = HERO_SLIDES[slide] ?? HERO_SLIDES[0]!;
  const cta = (pkg: typeof PACKAGES[number] = 'beta') => { setBookPkg(pkg); setBooking(true); };
  useEffect(() => {
    const timer = window.setTimeout(() => setSlide(current => (current + 1) % HERO_SLIDES.length), 5000);
    return () => window.clearTimeout(timer);
  }, [slide]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('booking')) setBooking(true);
    if (params.get('checklist')) setChecklist(true);
  }, []);

  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>('[data-nav-section]')];
    const update = () => {
      const marker = 140;
      let current = '';
      for (const element of targets) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) { current = element.dataset['navSection'] ?? ''; break; }
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  return <>
    <header className="site-header"><div className="page-width header-inner">
      <Wordmark/>
      <nav className="section-nav" aria-label="Page sections"><Link to="/guides" className="section-nav-link">Guides</Link><Link to="/locations" className="section-nav-link">Locations</Link>{NAV_SECTIONS.map(section => <a key={section.id} href={`#${section.id}`} className={`section-nav-link ${activeSection === section.id ? 'is-active' : ''}`} aria-current={activeSection === section.id ? 'true' : undefined}>{section.label}</a>)}</nav>
      <div className="header-right"><Button variant="editorial" className="header-cta" onClick={() => cta()}>Check arrival availability <ArrowUpRight strokeWidth={1.5}/></Button><span className="cap-status"><span className="status-dot"/>2 arrivals/week cap</span></div>
      <div className="mobile-nav">
        <button type="button" className="mobile-nav-trigger" aria-expanded={menuOpen} aria-controls="mobile-section-nav" onClick={() => setMenuOpen(!menuOpen)}>Sections <span>{menuOpen ? '−' : '+'}</span></button>
        {menuOpen && <nav id="mobile-section-nav" className="mobile-nav-panel" aria-label="Page sections"><Link to="/guides" onClick={() => setMenuOpen(false)}>Guides</Link><Link to="/locations" onClick={() => setMenuOpen(false)}>Locations</Link><button type="button" className="mobile-nav-cta" onClick={() => { setMenuOpen(false); cta(); }}>Check arrival availability ↗</button>{NAV_SECTIONS.map(section => <a key={section.id} href={`#${section.id}`} className={activeSection === section.id ? 'is-active' : ''} aria-current={activeSection === section.id ? 'true' : undefined} onClick={() => setMenuOpen(false)}>{section.label}</a>)}</nav>}
      </div>
    </div></header>

    <main>
      <section className="hero page-width">
        <div className="hero-layout">
          <Reveal className="hero-copy">
            <h1>Land in Montenegro<br className="desktop-break"/>{' '}with a verified home,<br className="desktop-break"/>{' '}active SIM and bank<br className="desktop-break"/>{' '}pipeline <em>in 14 days.</em></h1>
            <p className="hero-lede">Skip the WhatsApp ghosting, summer-eviction lease traps, and MUP confusion. We handle your airport pickup, 5+ verified apartment viewings in 72 hours, and warm handoffs to vetted Montenegrin lawyers and trusted local tradespeople.</p>
            <Button variant="editorial" className="hero-cta" onClick={() => cta()}>Claim your Founding Beta spot, €599 ↗</Button>
            <p className="hero-fineprint">Normally €1,490 · 3 of 5 beta spots left for Nov/Dec</p>
            <button type="button" className="text-link" onClick={() => setChecklist(true)}>{`Download your ${CHECKLIST_NAME} →`}</button>
          </Reveal>
          <Reveal className="hero-visual">
            <div className="hero-carousel" role="region" aria-roledescription="carousel" aria-label="Montenegro hubs" tabIndex={0} onKeyDown={event => { if (event.key === 'ArrowLeft') setSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length); if (event.key === 'ArrowRight') setSlide((slide + 1) % HERO_SLIDES.length); }}>
              <div className="hero-carousel-frame">
                {HERO_SLIDES.map((item, i) => <img key={item.src} className={`hero-photo ${i === slide ? 'is-active' : ''}`} src={item.src} alt={item.alt} loading={i === 0 ? 'eager' : 'lazy'} aria-hidden={i !== slide} fetchPriority={i === 0 ? 'high' : undefined}/>)}
              </div>
              <div className="hero-carousel-bar">
                <p className="photo-caption">{String(slide + 1).padStart(2, '0')} / {activeSlide.label}</p>
                <div className="hero-carousel-controls"><button type="button" onClick={() => setSlide((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} aria-label="Previous photo">←</button><span className="hero-carousel-count">{slide + 1} / {HERO_SLIDES.length}</span><button type="button" onClick={() => setSlide((slide + 1) % HERO_SLIDES.length)} aria-label="Next photo">→</button></div>
              </div>
              <div className="hero-dots" aria-label="Choose a photo">{HERO_SLIDES.map((item, i) => <button key={item.src} type="button" className={i === slide ? 'is-active' : ''} onClick={() => setSlide(i)} aria-label={`Show ${item.label}`} aria-pressed={i === slide}/>)}</div>
            </div>
          </Reveal>
        </div>
        <div className="hero-bottom"><span className="hero-bottom-label">One local partner. All of Montenegro.</span><div className="hero-cities pr-4">{['Tivat', 'Kotor', 'Budva', 'Podgorica', 'Danilovgrad', 'Kolašin', 'Bar'].map(cityName => <span key={cityName}><MapPin size={13} strokeWidth={1.3}/>{cityName}</span>)}</div></div>
      </section>

      <section className="timeline-section page-width" id="arrival" data-nav-section="arrival" aria-label="The 14-day arrival timeline">
        <Reveal><h2 className="timeline-title">14-day transformation snapshot</h2></Reveal>
        <div className="timeline">{TIMELINE.map(step => <div className="timeline-item" key={step.label}><span className="timeline-label">{step.label}</span><p>{step.body}</p></div>)}</div>
      </section>

      <section className="dark-band" id="reality" data-nav-section="reality"><div className="page-width">
        <Reveal className="narrative-column">
          <span className="eyebrow">The first week shouldn’t cost you half a year</span>
          <h2 className="section-title">Why most newcomers<br/>lose several months</h2>
          <p className="narrative">Picture landing at Tivat or Podgorica at 9:30 PM with two suitcases and a dead phone. Your host hasn’t replied on WhatsApp in four hours. Tomorrow morning, the 24-hour ‘White Card’ registration clock starts ticking. Miss it and face a €60–€600 border fine. Meanwhile, banks ask for residency before opening an account, and coastal landlords slip in June 1st summer-eviction clauses.</p>
        </Reveal>
        <Reveal className="fascinations">{FASCINATIONS.map((text, i) => <div key={text} className="fascination"><span className="fascination-number">0{i + 1}</span><p>{text}</p></div>)}</Reveal>
      </div></section>

      <section className="section page-width hubs" id="hubs" data-nav-section="hubs">
        <Reveal>
          <div className="section-head"><div><span className="eyebrow">Different places. The same peace of mind.</span><h2 className="section-title">One concierge. Every major hub.</h2></div><p className="section-note">The coast, the capital, or somewhere quieter.<br/>We meet you where your life is going.</p></div>
          <div className="city-tabs" role="tablist" aria-label="Montenegro city">{HUBS.map((hub, i) => <Button key={hub} variant={i === city ? 'selected' : 'choice'} className="city-tab" role="tab" aria-selected={i === city} onClick={() => setCity(i)}>{hub}</Button>)}</div>
          <AnimatePresence mode="wait"><motion.div className="city-panel" key={city} role="tabpanel" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .3 }}>
            <div className="city-stat"><span className="stat-label"><Plane size={14} strokeWidth={1.5}/>Airport to your doorstep</span><div className="stat-value">{context?.transfer}</div><p className="stat-note">{context?.airport}</p></div>
            <div className="city-stat"><span className="stat-label"><Home size={14} strokeWidth={1.5}/>Long-term rental benchmark</span><div className="stat-value">{context?.rent}</div><p className="stat-note">{context?.rentNote}<br/>Indicative ranges, not live quotes.</p></div>
            <div className="city-stat"><span className="stat-label"><Wifi size={14} strokeWidth={1.5}/>Your work-from-anywhere setup</span><div className="stat-value">{context?.fiber}</div><p className="stat-note">{context?.fiberNote}</p></div>
            <p className="city-ecosystem">Includes vetted introductions to local health clinics, insurance brokers, and schools in each hub.</p>
            <div className="city-guide-links">{CITY_GUIDES[city]?.map(guide => <Link key={guide.href} to={guide.href} className="city-guide-link">Read full {guide.label} relocation guide <ArrowRight size={12}/></Link>)}</div>
          </motion.div></AnimatePresence>
          <div className="city-guide-index"><span>All hub guides</span>{CITY_GUIDES.flat().map(guide => <Link key={guide.href} to={guide.href} className="city-guide-link">{guide.label} <ArrowRight size={12}/></Link>)}</div>
        </Reveal>
      </section>

      <section className="founder-strip page-width" id="founder" data-nav-section="founder"><Reveal className="founder-inner">
        <figure className="founder-figure">
          <img className="founder-portrait" src={FOUNDER_PHOTO_URL || publicUrl('/profile.jpg')} alt="Montenegro Landing Pad founder"/>
          <figcaption className="founder-caption">Montenegro Landing Pad - Founder</figcaption>
        </figure>
        <div>
          <span className="eyebrow">Who's behind this</span>
          <h2 className="founder-name">We are out to end the Montenegro newcomer tax and make your first 14 days effortless.</h2>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">Our goal is simple: turn what usually takes 29 frustrating months of trial and error into the smoothest 14 days you have ever had in Europe.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">Where we started: when we moved to Montenegro in December 2023, we thought it was going to be easy; after all we have moved across continents several times already, we had zero local connections and tried to figure everything out ourselves.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">It took until May 2026, living in three different cities along the way, just to reach our little piece of paradise with three cars, three dogs, and our own <a href="https://tinyurl.com/demeterrace" target="_blank" rel="noreferrer">organic permaculture farm</a>. Along the way we went through 4 immigration experts, 7 accountants, 2 lawyers, and 8 property agents, spending well over €10,000 while still getting ignored by local repair people, banks, MUP, customs, and police.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">What made no sense: once we finally cracked the code, we saw why newcomers get burned. Traditional agencies hide behind vague custom quotes, take commissions from landlords, and walk away the moment legal papers are filed, leaving you alone in a small-village culture where nothing moves without real relationships.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">What we decided to do: we built the exact shortcut we would have gladly paid €10,000 for in December 2023. A 100% conflict-free, fixed-price arrival partner that takes zero kickbacks, guarantees 5+ verified viewings in 72 hours, and connects you directly to licensed attorneys and 20+ vetted local tradespeople nationwide.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">What this means for you: you skip the 29-month learning curve and wasted fees, step off the plane with a real local team in your corner, and start actually living here in two weeks.</p>
          <p className="founder-note max-w-[60ch] text-[17px] leading-[1.68]">Where we are taking this: five years from now, if we do our job right, moving to Montenegro stops being a cautionary tale on Reddit. Honest local tradespeople and fair landlords thrive, newcomers stop getting ripped off, and Montenegro becomes known not just for its beauty, but as the easiest place in Europe to build a new life.</p>
        </div>
      </Reveal></section>

      <section className="voices page-width" id="voices" data-nav-section="voices"><Reveal>
        <span className="eyebrow">REAL EXPAT VOICES · PUBLIC FORUMS &amp; BLOGS</span>
        <h2 className="voices-title">It Wasn’t Just Us.</h2>
        <p className="voices-subhead">Before you book a flight, read what newcomers actually run into when they try to navigate Montenegro alone.</p>
      </Reveal>
        <div className="voice-tabs" role="tablist" aria-label="Expat report categories">{VOICE_TABS.map((tab, i) => <Button key={tab.label} type="button" role="tab" aria-selected={voiceTab === i} variant={voiceTab === i ? 'selected' : 'choice'} className="voice-tab" onClick={() => setVoiceTab(i)}>{tab.label} ({tab.count})</Button>)}</div>
        <p className="voice-helper">Showing real expat reports · Click tabs to explore</p>
        <AnimatePresence mode="wait"><motion.div key={voiceTab} className="voices-grid" role="tabpanel" initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .3 }}>{VOICE_TABS[voiceTab]?.indices.map(index => { const voice = VOICES[index]!; return <figure className="voice" key={voice.quote}><blockquote>{voice.quote}</blockquote><figcaption><a href={voice.url} target="_blank" rel="noopener noreferrer">Source ↗</a><span>{voice.source}</span></figcaption></figure>; })}</motion.div></AnimatePresence>
      </section>

      <section className="uplift" id="life"><div className="page-width"><Reveal>
        <span className="eyebrow">THE OTHER SIDE OF THE MOUNTAIN</span>
        <h2 className="voices-title">Why Nobody Leaves Once the Noise Is Behind Them.</h2>
        <p className="voices-subhead">Don’t let the paperwork scare you off. Why did we fight through 29 months of red tape just to stay here? Because once you get past the front door, Montenegro gives you a life that’s almost impossible to buy anywhere else in Europe: morning coffee by the sea, snowy mountains less than an hour away, streets where your kids can walk safely after dark, and a pace of life that actually lets you breathe. The country isn’t the problem. Doing it without local connections is.</p>
      </Reveal>
        <Reveal className="uplift-photos">
          <figure className="uplift-photo"><img src={publicUrl('/A1%20-%20Kotor%20Bay.jpg')} alt="Kotor Bay on the Montenegrin coast"/><figcaption>Kotor Bay</figcaption></figure>
          <figure className="uplift-photo"><img src={publicUrl('/A2%20-%20Sveti%20Stefan%20on%20the%20Adriatic%20Coast.jpg')} alt="Sveti Stefan on the Adriatic coast"/><figcaption>Sveti Stefan, Adriatic coast</figcaption></figure>
        </Reveal>
        <Reveal className="voices-grid uplift-grid">{UPLIFT_VOICES.map(voice => <figure className="voice" key={voice.quote}><blockquote>{voice.quote}</blockquote><figcaption><a href={voice.url} target="_blank" rel="noopener noreferrer">Source ↗</a><span>{voice.source}</span></figcaption></figure>)}</Reveal>
        <Reveal className="uplift-closing"><figure className="uplift-photo"><img src={publicUrl('/A3%20-%20Black%20Lake,%20Durmitor%20National%20Park.jpg')} alt="Black Lake in Durmitor National Park"/><figcaption>Black Lake, Durmitor National Park</figcaption></figure></Reveal></div></section>

      <section className="value-band" id="value" data-nav-section="pricing"><div className="page-width value-stack">
        <Reveal className="section-intro"><span className="eyebrow">Everything between landing and living</span><h2 className="section-title">Not just an arrival.<br/>A proper beginning.</h2></Reveal>
        <Reveal className="callouts">
          <div className="callout"><p><strong>100% conflict-free advisor:</strong> We never take secret landlord or contractor kickbacks. If an apartment has a bad contract or hidden flaw, we tell you to walk away.</p></div>
          <div className="callout"><p>Backed by our vetted nationwide network: licensed Montenegrin attorneys, bilingual dispatchers, 20+ vetted local tradespeople (plumbers, electricians, AC &amp; appliance techs), and pre-screened landlords across the country.</p></div>
          <div className="callout"><p>Lawyers file your MUP papers. We actually pick you up at Tivat or Podgorica, verify your White Card, walk 5+ apartments with you to stop June 1st eviction traps, set up fiber internet, and hand you 20+ vetted local tradespeople.</p></div>
        </Reveal>
        <Reveal>
          <div className="value-grid">{VALUES.map(([title, value], i) => <div className="value-item" key={title}><Check size={16} strokeWidth={1.5}/><div>{i > 3 && <span className="bonus">Included bonus</span>}<h3>{title}</h3></div><span className="value-amount">€{value} value</span></div>)}</div>
          <div className="value-total"><span>Your complete settling-in stack</span><strong>€2,100+ in value</strong></div>
        </Reveal>
      </div></section>

      <section className="pricing-band" id="pricing" data-nav-section="pricing"><div className="page-width pricing-wrap">
        <Reveal className="who-not-note"><p className="max-w-[58ch] mx-auto text-center text-[#2E3D42]">Who this is not for: €350/month budget backpackers or anyone looking for legal shortcuts around MUP. Built strictly for remote professionals, founders, and families who refuse to waste several months in Montenegro.</p></Reveal>
        <Reveal className="pricing-transparency"><p>Unlike relocation agencies that hide fees behind "custom quotes," our Founding Beta is fixed at €599 (or €199 deposit today + €400 only after you walk 5+ verified apartments).</p></Reveal>
        <Reveal className="pricing-grid">
          <div className="price-box flex flex-col justify-between">
            <div className="price-top"><span className="eyebrow">Founding beta invitation</span><span className="price-badge">{OFFER.spotsLeft} of 5 beta spots left for Nov/Dec</span></div>
            <div><div className="price">€599 <del>€1,490</del></div><p className="split-pay">Or €{OFFER.deposit} deposit today + €{OFFER.balance} after your first 5 verified viewings.</p><p className="price-sub">In exchange for honest feedback. One fee. A thoughtfully coordinated 14-day arrival.</p></div>
            <p className="price-guarantee">72-hour viewing guarantee: 5+ verified apartments in 72h or 100% refund and €300 hotel credit.</p>
            <Button variant="editorial" className="price-cta mt-auto" onClick={() => cta('beta')}>Claim your Founding Beta spot <ArrowUpRight/></Button>
          </div>
          <div className="price-box flex flex-col justify-between">
            <div className="price-top"><span className="eyebrow">For families & executives</span><span className="price-badge">White-glove, 90 days</span></div>
            <div><div className="price">€1,290 <del>€3,490</del></div><p className="price-sub">All 6 Founding Beta items, plus:</p><ul className="exec-list">{['School & pediatrician introductions', 'Car rental or purchase coordination', 'Full utility & fiber internet handover', '90 days of priority WhatsApp concierge'].map(x => <li key={x}><Check size={14} strokeWidth={1.5}/>{x}</li>)}</ul></div>
            <Button variant="editorial" className="price-cta mt-auto" onClick={() => cta('executive')}>Request Executive & Family <ArrowUpRight/></Button>
          </div>
        </Reveal>
        <Reveal className="guarantee"><ShieldCheck size={20} strokeWidth={1.5}/><p className="guarantee-lead">Most agencies tell you "no timeline is guaranteed." While MUP and banks control legal approvals, we put skin in the game on what we control: execution speed and zero checklist errors.</p><h3>The 72-hour viewing and zero-error guarantee</h3><p>If we don’t get you inside 5+ verified apartments within 72 hours of kickoff, or if you miss a step due to an incomplete checklist, we refund 100% of your fee and cover up to €300 in extra bridge accommodation.</p></Reveal>
        <p className="ps-note max-w-2xl mx-auto text-center text-[15px] text-[#2E3D42] mt-6">P.S. Our 2-arrivals-per-week cap is real: we personally vet every landlord and lease shortlist before you ever step inside. Once the remaining Nov/Dec beta spots are claimed, the rate moves to €1,490.</p>
        <p className="legal">We are a practical settling-in coordinator, not a law firm or real-estate agency. Direct rent, hotel, and licensed lawyer fees are paid directly to providers.</p>
      </div></section>

      <section className="brief page-width" id="brief" data-nav-section="brief"><Reveal>
        <h2 className="section-title">The 2026 Relocation Brief</h2>
        <p className="brief-subtitle">The exact rules, timelines, and banking realities we coordinate around, so nothing catches you off guard.</p>
      </Reveal>
        <div className="brief-tabs" role="tablist" aria-label="Relocation brief topics">{BRIEF_TABS.map((tab, i) => <Button key={tab.label} type="button" role="tab" aria-selected={briefTab === i} variant={briefTab === i ? 'selected' : 'choice'} className="brief-tab" onClick={() => setBriefTab(i)}>{tab.label}</Button>)}</div>
        <AnimatePresence mode="wait"><motion.div key={briefTab} className="brief-panel" role="tabpanel" initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .3 }}>
          <p className="brief-lead">{BRIEF_TABS[briefTab]?.lead}</p>
          <ul className="brief-list">{BRIEF_TABS[briefTab]?.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          {BRIEF_TABS[briefTab]?.note && <p className="brief-note">{BRIEF_TABS[briefTab]?.note}</p>}
        </motion.div></AnimatePresence>
      </section>

      <section className="section page-width faq-layout" id="faq"><Reveal>
        <span className="eyebrow">A few things, clearly answered</span><h2 className="section-title">Before you<br/>make the move.</h2><p className="section-note">A clear plan starts with clear expectations.</p>
      </Reveal><Reveal><Accordion type="single" collapsible>{FAQS.map(([question, answer], i) => <AccordionItem key={question} value={`faq-${i}`}><AccordionTrigger className="faq-question">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></Reveal></section>

      <section className="page-width hvco-wrap" id="checklist"><Reveal className="hvco"><div><h2 className="hvco-title">Not landing for 60+ days?</h2><p className="hvco-copy">{`Grab our ${CHECKLIST_NAME}: avoid the €600 White Card border fine, bank Catch-22, and June 1st lease trap.`}</p></div><Button variant="editorial" className="header-cta hvco-cta" onClick={() => setChecklist(true)}>Send me the free checklist →</Button></Reveal></section>
    </main>

    <footer className="footer"><div className="page-width"><div className="footer-top"><Wordmark/><Button variant="editorial" className="header-cta" onClick={() => cta()}>Your next chapter starts here <ArrowUpRight/></Button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Montenegro Landing Pad. A softer landing, nationwide.</span><div className="footer-links"><Link to="/guides">Guides</Link><Link to="/locations">Locations</Link><Link to="/services/property-watch-and-maintenance">Property Watch</Link><Link to="/about/our-29-month-montenegro-story">Our story</Link><Link to="/resources/montenegro-expat-glossary">Glossary</Link><a href={waLink("Hi, I'm planning a move to Montenegro and have a question about the Landing Pad.")} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight className="inline" size={10}/></a><span>Tivat · Kotor · Budva · Podgorica · Danilovgrad · Kolašin · Bar (and surrounding areas)</span></div></div></div></footer>
    <BookingDrawer key={bookPkg} pkg={bookPkg} open={booking} onOpenChange={setBooking}/>
    <ChecklistModal open={checklist} onOpenChange={setChecklist}/>
  </>;
}

import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL } from '@/config/siteConfig';

const FAQS = [
  { question: 'Why did it take 29 months?', answer: 'We arrived in December 2023 with no local connections. Until May 2026 we moved through three cities, opened a company, switched to a property-based residency route, and worked through 21 professionals before the pieces finally fit.' },
  { question: 'What did the learning process cost?', answer: 'Well over €10,000 in professional fees, wasted quotes, and avoidable mistakes. That figure excludes the time lost to unanswered messages and paperwork queues.' },
  { question: 'What does conflict-free mean for you?', answer: 'We take zero landlord or contractor kickbacks. Our fee is fixed and our only client is you, so we can tell you to walk away from a bad apartment or a bad quote.' },
];

export const Route = createFileRoute('/about/our-29-month-montenegro-story')({
  head: () => ({
    meta: [
      { title: 'Our 29-month Montenegro relocation story: why we built Landing Pad' },
      { name: 'description', content: 'How moving to Montenegro in December 2023 cost us 29 months, €10,000+, and 21 professionals before we settled on our permaculture farm in May 2026.' },
      { property: 'og:title', content: 'Our 29-month Montenegro relocation story: why we built Landing Pad' },
      { property: 'og:description', content: 'The true story behind a fixed-price, conflict-free arrival partner in Montenegro.' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: `${SITE_URL}/about/our-29-month-montenegro-story` },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/about/our-29-month-montenegro-story` }],
    scripts: [{ type: 'application/ld+json', children: faqJsonLd(FAQS) }],
  }),
  component: OurStory,
});

function OurStory() {
  return (
    <GuideLayout
      breadcrumb="Our story"
      eyebrow="Why we exist"
      title="Our 29-month Montenegro story"
      summary="We arrived in Montenegro in December 2023 believing the move would be easy. It took until May 2026, three cities, 21 professionals, and well over €10,000 to reach our little piece of paradise with three cars, three dogs, and our own organic permaculture farm. We built Montenegro Landing Pad so you do not have to repeat that expensive learning curve."
      faqs={FAQS}
      bookingDrawer
    >
      <section>
        <h2>Where we started</h2>
        <p>We had moved across continents before, so we assumed we could handle Montenegro alone. What we underestimated was the local network behind every practical step. With zero local connections, we had to find our own landlords, accountants, tradespeople, lawyers, and property agents, often by trial and error.</p>
      </section>

      <section>
        <h2>What the 29 months cost</h2>
        <ul className="guide-checklist">
          <li>We lived in three different cities while working out where we actually wanted to settle.</li>
          <li>We opened a company and later switched to a property-based residency route.</li>
          <li>We worked through 4 immigration experts, 7 accountants, 2 lawyers, and 8 property agents.</li>
          <li>We spent well over €10,000, while still getting ignored by local repair people, banks, MUP, customs, and police.</li>
          <li>By May 2026 we had three cars, three dogs, and our own organic permaculture farm, documented at <a href="https://tinyurl.com/demeterrace" target="_blank" rel="noreferrer">https://tinyurl.com/demeterrace</a>.</li>
        </ul>
      </section>

      <section>
        <h2>Why Montenegro runs like a village</h2>
        <p>Once we finally cracked the code, the pattern was obvious. Formal rules exist, but progress depends on who you know. Traditional agencies hide behind vague custom quotes, take commissions from landlords, and walk away once the legal papers are filed. Newcomers are left alone in a small-village culture where nothing moves without real relationships.</p>
      </section>

      <section>
        <h2>The shortcut we wished existed</h2>
        <p>In December 2023 we would have gladly paid €10,000 for an honest local partner. So we built one. Montenegro Landing Pad is a 100% conflict-free arrival partner with a fixed price, zero landlord or contractor kickbacks, a 72-hour viewing guarantee, and direct introductions to licensed attorneys and 20+ vetted local tradespeople nationwide.</p>
      </section>

      <section>
        <h2>See how we compare</h2>
        <div className="guide-internal-links">
          <Link to="/guides/montenegro-relocation-concierge-vs-law-firm">Concierge vs. law firm vs. DIY <ArrowRight size={13}/></Link>
          <Link to="/guides/moving-to-montenegro-checklist">Your first 30 days <ArrowRight size={13}/></Link>
          <Link to="/guides/finding-reliable-tradespeople-montenegro">Finding reliable tradespeople <ArrowRight size={13}/></Link>
          <Link to="/locations">Location guides <ArrowRight size={13}/></Link>
        </div>
      </section>
    </GuideLayout>
  );
}

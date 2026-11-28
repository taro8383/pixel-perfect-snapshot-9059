import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { faqJsonLd, GuideLayout } from '@/components/GuideLayout';
import { SITE_URL, ogImageUrl, publicUrl } from '@/config/siteConfig';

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
      { property: 'og:image', content: ogImageUrl('/OURSTORY.png') },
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
      summary="We arrived in Montenegro in December 2023 thinking we could wing it. Twenty-nine months, three cities, 21 professionals, and well over €10,000 later, we built the exact shortcut we wished had existed on day one."
      faqs={FAQS}
      heroImage={{ src: publicUrl('/OURSTORY.png'), alt: 'Green valley and mountain peaks under low clouds in Montenegro', caption: 'The Montenegro landscape where our story began' }}
      bookingDrawer
    >
      <section>
        <h2>Thinking we could figure it out alone</h2>
        <p>We had moved across countries before. We knew how to pack boxes, book flights, read contracts, and ask smart questions. So when we landed in Montenegro in December 2023, we made the exact mistake almost every capable newcomer makes: we assumed that if we worked hard, stayed polite, and hired a few specialists, everything would fall into place in a month or two. Instead, it took us until May 2026, 29 long months, to reach the life we actually came here to build.</p>
      </section>

      <section>
        <h2>The 21-professional carousel and €10,000+ tuition</h2>
        <p>Nobody warns you how frustrating it feels when nothing moves and nobody calls you back. With zero local connections on arrival, every practical step became an expensive guessing game. Over those 29 months, we lived in three different cities, opened a local company, and later transitioned to a property-based residency route. We worked through 4 immigration experts, 7 accountants, 2 lawyers, and 8 property agents. Even after hiring 21 professionals, we still got ignored by local repair people when things broke, and we still hit dead ends at banks, MUP counters, customs desks, and police offices. Every time we thought we were two weeks away from being settled, another three months disappeared.</p>
      </section>

      <section>
        <h2>Why Montenegro runs like a small village</h2>
        <p>Somewhere along the way, the pattern became obvious. Montenegro is not broken in the way people complain about online. With roughly 620,000 residents, it simply operates like a small village. Rules exist on paper, but progress in real life runs on personal trust. Without someone local vouching for you, you get quoted tourist prices, offered winter-only leases, or left waiting on unanswered WhatsApp messages. Traditional relocation agencies knew this, yet most hid behind vague custom quotes, took commissions from landlords, and walked away the moment legal filings were submitted.</p>
      </section>

      <section>
        <h2>From 29 months of friction to our piece of paradise</h2>
        <p>By May 2026, after finally building the right local relationships, the noise stopped. Today we are settled with three cars, three dogs, and our own <a className="guide-inline-link" href="https://tinyurl.com/demeterrace" target="_blank" rel="noopener noreferrer">organic permaculture farm</a>. Once you get past the front door, Montenegro gives you clean mountain air, safety, real food, and a pace of living you cannot buy in Western Europe. Looking back at December 2023, if a service like Montenegro Landing Pad had existed when we landed, I would have gladly paid over €10,000 for it on day one. We already spent more than that on dead-end fees alone, never mind the lost time. That is why we built a 100% conflict-free arrival partner with transparent fixed pricing, a 72-hour viewing guarantee, licensed legal partners, and 20+ vetted local tradespeople nationwide.</p>
      </section>

    </GuideLayout>
  );
}

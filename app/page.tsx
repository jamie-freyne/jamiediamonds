import Link from 'next/link';
import Image from 'next/image';
import ArtworkGrid from '@/components/ArtworkGrid';
import DiamondMark from '@/components/DiamondMark';
import { artworks } from '@/lib/artworks';

export default function HomePage() {
  // Featured trio on the homepage — Hayley, Brody, and Evie.
  // (Simon Neil is already the hero image above, so we don't double-feature him.)
  const featuredSlugs = ['hayley-williams', 'brody-dalle', 'evie'];
  const featured = featuredSlugs
    .map((slug) => artworks.find((a) => a.slug === slug))
    .filter((a): a is (typeof artworks)[number] => Boolean(a));
  const hero = artworks.find((a) => a.slug === 'simon-neil') ?? artworks[0];

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end">
          <div className="md:col-span-7">
            <p className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted mb-6">
              <DiamondMark size={10} />
              Portrait artist — Commissions open
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight">
              Painting portraits with the volume turned up.
            </h1>
            <p className="mt-8 max-w-prose text-lg text-ink/80 leading-relaxed">
              I&apos;m Diamonds — a contemporary portrait artist working in
              oils. I paint people and pets with bold colour, character and a
              different point of view.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 text-sm tracking-wide hover:bg-ink/85 transition-colors"
              >
                Commission a portrait
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center px-6 py-3 text-sm tracking-wide border border-ink/20 hover:border-ink transition-colors"
              >
                See the work
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* In the studio — work-in-progress / craftsmanship */}
      <section className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-t border-rule pt-12 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <Image
              src="/art/hayley-williams-wip.jpg"
              alt="Work-in-progress oil painting of Hayley Williams on the easel"
              width={1500}
              height={1999}
              sizes="(max-width: 768px) 100vw, 56vw"
              className="w-full h-auto"
            />
          </div>
          <div className="md:col-span-5 order-1 md:order-2">
            <h2 className="flex items-center gap-3 font-display text-3xl md:text-4xl leading-tight mb-6">
              <DiamondMark size={20} />
              In the studio
            </h2>
            <p className="text-ink/80 leading-relaxed max-w-prose mb-4">
              Every portrait starts with a blank panel, a reference and an idea
              of what makes the subject interesting.
            </p>
            <p className="text-ink/80 leading-relaxed max-w-prose mb-4">
              I work in oils, building each painting slowly by hand — looking
              for expression, character and the small details that make a
              portrait feel alive.
            </p>
            <p className="text-ink/80 leading-relaxed max-w-prose">
              Some paintings are personal work, others are commissions. People,
              pets, musicians or something completely different — the subject
              changes, but the aim stays the same: to make something with
              personality that deserves to live on a wall.
            </p>
            <p className="text-xs tracking-[0.08em] uppercase text-muted mt-6">
              Hayley Williams · Work in Progress · Oil on Panel
            </p>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
        <div className="flex items-baseline justify-between mb-10 border-t border-rule pt-10">
          <h2 className="flex items-center gap-3 font-display text-3xl md:text-4xl">
            <DiamondMark size={20} />
            Selected work
          </h2>
          <Link href="/work" className="link-underline text-sm">
            View all →
          </Link>
        </div>
        <ArtworkGrid items={featured} />
      </section>

      {/* Commission strip */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-24 md:mt-32">
        <div className="border-t border-rule pt-12 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <h2 className="flex items-center gap-3 font-display text-3xl md:text-4xl leading-tight">
              <DiamondMark size={20} />
              Commission a piece
            </h2>
          </div>
          <div className="md:col-span-7 text-ink/80 leading-relaxed">
            <p className="max-w-prose">
              People and pets are my first love, but I&apos;m always up for
              other subjects too. Every commission is quoted individually —
              tell me about who you want painted and any references you have,
              and I&apos;ll come back with timing and a price.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block link-underline text-sm"
            >
              Start a conversation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

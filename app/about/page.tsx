import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import DiamondMark from '@/components/DiamondMark';
import { artworks } from '@/lib/artworks';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Jamie Diamonds is a contemporary portrait artist working in oils — bold colour, character, and a different point of view.',
};

export default function AboutPage() {
  const side = artworks[0];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24">
      <p className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted mb-4">
        <DiamondMark size={10} />
        About
      </p>
      <h1 className="font-display text-5xl md:text-6xl tracking-tight mb-12 md:mb-16">
        Different perspective, same paint.
      </h1>

      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-7 space-y-6 text-lg leading-relaxed text-ink/85 max-w-prose">
          <p>
            I&apos;m Diamonds — a contemporary portrait artist working in
            oils. I paint people and pets with bold colour, character and a
            different point of view.
          </p>
          <p>
            My work leans into visible brushwork and the kind of expressions
            you don&apos;t usually see hung on a wall — I&apos;m looking for
            what makes a subject feel alive, not just what they look like.
          </p>
          <p>
            Some paintings are personal work, others are commissions. People,
            pets, musicians or something completely different — the subject
            changes, but the aim stays the same: to make something with
            personality that deserves to live on a wall.
          </p>
          <p>
            <Link href="/contact" className="link-underline">
              Say hello →
            </Link>
          </p>
        </div>

        <div className="md:col-span-5">
          <Image
            src={side.src}
            alt={side.alt}
            width={side.width}
            height={side.height}
            sizes="(max-width: 768px) 100vw, 40vw"
            className="w-full h-auto"
          />
          <p className="text-xs text-muted mt-3 uppercase tracking-wide">
            From the studio
          </p>
        </div>
      </div>
    </section>
  );
}

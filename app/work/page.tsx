import type { Metadata } from 'next';
import ArtworkGrid from '@/components/ArtworkGrid';
import DiamondMark from '@/components/DiamondMark';
import { artworks } from '@/lib/artworks';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected portraits by Jamie Diamonds.',
};

export default function WorkPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24">
      <div className="mb-12 md:mb-20">
        <p className="flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-muted mb-4">
          <DiamondMark size={10} />
          Work
        </p>
        <h1 className="font-display text-5xl md:text-6xl tracking-tight">
          Selected portraits
        </h1>
      </div>
      <ArtworkGrid items={artworks} priorityFirst />
    </section>
  );
}

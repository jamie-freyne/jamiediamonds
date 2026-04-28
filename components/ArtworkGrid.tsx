import Image from 'next/image';
import type { Artwork } from '@/lib/artworks';

export default function ArtworkGrid({
  items,
  priorityFirst = false,
}: {
  items: Artwork[];
  priorityFirst?: boolean;
}) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
      {items.map((a, i) => (
        <li key={a.slug} className="group">
          <div className="relative w-full overflow-hidden bg-rule/40">
            <Image
              src={a.src}
              alt={a.alt}
              width={a.width}
              height={a.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={priorityFirst && i === 0}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-4">
            <p className="font-display text-xl leading-none">{a.title}</p>
            {a.medium && (
              <p className="text-xs text-muted tracking-wide uppercase">
                {a.medium}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

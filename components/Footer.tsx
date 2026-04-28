import Link from 'next/link';
import DiamondMark from './DiamondMark';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-rule mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="flex items-end gap-5">
          <DiamondMark size={56} />
          <div>
            <p className="font-display text-3xl leading-none">Jamie Diamonds</p>
            <p className="text-muted text-sm mt-2">Portrait artist. Commissions open.</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-6 text-sm">
          <li>
            <Link href="/contact" className="link-underline">
              Get in touch
            </Link>
          </li>
          <li>
            <a
              href="https://instagram.com/jdiamonds_art"
              target="_blank"
              rel="noreferrer"
              className="link-underline"
            >
              Instagram
            </a>
          </li>
          <li>
            <a href="mailto:jamie_freyne@hotmail.co.uk" className="link-underline">
              Email
            </a>
          </li>
        </ul>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-8 text-xs text-muted">
        © {year} Jamie Diamonds. All artwork © the artist.
      </div>
    </footer>
  );
}

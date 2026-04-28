type Props = {
  /** Pixel size — controls width and height proportionally. */
  size?: number;
  /** Kept for backwards compatibility — ignored. Always renders solid red. */
  variant?: 'solid' | 'insignia';
  className?: string;
  /** A11y label. Decorative by default. */
  title?: string;
};

/** Card-suite red. Tweak in one place. */
const DIAMOND_RED = '#c8102e';

/**
 * The Jamie Diamonds mark — a bold, fully-filled card-suite diamond in suit-red.
 * One shape, no outline, no inner cut. Use everywhere.
 */
export default function DiamondMark({
  size = 16,
  className,
  title,
}: Props) {
  const decorative = !title;
  const width = size * (2 / 3); // diamond is taller than wide

  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 24 36"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? 'presentation' : 'img'}
      aria-hidden={decorative}
      aria-label={title}
    >
      <path d="M12 0 L24 18 L12 36 L0 18 Z" fill={DIAMOND_RED} />
    </svg>
  );
}

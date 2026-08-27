export type Artwork = {
  slug: string;
  title: string;
  year?: number;
  medium?: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

// To add more work: drop a JPG into /public/art and add a new entry below.
// width/height are used by next/image to reserve space.
export const artworks: Artwork[] = [
  {
    slug: 'simon-neil',
    title: 'Simon Neil',
    medium: 'Oil on Panel',
    src: '/art/simon-neil.jpg',
    width: 1601,
    height: 1998,
    alt: 'Oil portrait of Simon Neil mid-scream with a guitar',
  },
  {
    slug: 'brody-dalle',
    title: 'Brody Dalle',
    medium: 'Oil on Panel',
    src: '/art/brody-dalle.jpg',
    width: 1998,
    height: 1599,
    alt: 'Side-profile oil portrait of Brody Dalle on a green background',
  },
  {
    slug: 'anthony-joshua',
    title: 'Anthony Joshua',
    medium: 'Oil on Panel',
    src: '/art/anthony-joshua.jpg',
    width: 1599,
    height: 1998,
    alt: 'Oil portrait of Anthony Joshua on a vivid red background',
  },
  {
    slug: 'conclave',
    title: 'Conclave',
    medium: 'Oil on Panel',
    src: '/art/conclave.jpg',
    width: 1500,
    height: 2000,
    alt: 'Oil portrait — bald-headed figure with intense blue eyes and dark linework on the shoulders, set against a soft white background',
  },
  {
    slug: 'clara',
    title: 'Clara',
    medium: 'Oil on Panel',
    src: '/art/clara.jpg',
    width: 1523,
    height: 1998,
    alt: 'Oil portrait of Clara in a red jacket against a black background',
  },
  {
    slug: 'first-day',
    title: 'First Day',
    medium: 'Oil on Panel',
    src: '/art/first-day.jpg',
    width: 1505,
    height: 1998,
    alt: 'Oil portrait of a smiling boy in a white shirt with flame-decal braces on a blue background',
  },
  {
    slug: 'jamie',
    title: 'Jamie',
    medium: 'Oil on Panel',
    src: '/art/jamie.jpg',
    width: 2000,
    height: 1620,
    alt: 'Oil self-portrait — bearded figure with long hair laughing, against a blue and ochre background with a burst of cream brushstrokes',
  },
  {
    slug: 'belle',
    title: 'Belle',
    medium: 'Oil on Canvas',
    src: '/art/belle.jpg',
    width: 1631,
    height: 2000,
    alt: 'Painterly oil portrait of Belle, a golden-brown collie with a white blaze, tongue out, against a multi-coloured background',
  },
  {
    slug: 'ava',
    title: 'Ava',
    medium: 'Oil on Panel',
    src: '/art/ava.jpg',
    width: 1547,
    height: 1998,
    alt: 'Oil portrait of Ava',
  },
  {
    slug: 'she-fks-with-my-head',
    title: 'She F**ks With My Head',
    medium: 'Oil on Panel',
    src: '/art/she-fks-with-my-head.jpg',
    width: 1509,
    height: 1998,
    alt: 'Oil portrait — She F**ks With My Head',
  },
  {
    slug: 'travis-barker',
    title: 'Travis Barker',
    medium: 'Charcoal on paper · WIP',
    src: '/art/travis-barker.jpg',
    width: 1459,
    height: 2000,
    alt: 'Charcoal-on-paper work-in-progress sketch of Travis Barker',
  },
  {
    slug: 'echoe-and-ollie',
    title: 'Echoe and Ollie',
    medium: 'Oil on Panel',
    src: '/art/echoe-and-ollie.jpg',
    width: 1998,
    height: 1345,
    alt: 'Oil portrait of two cats, Echoe and Ollie',
  },
  {
    slug: 'hayley-williams',
    title: 'Hayley Williams',
    medium: 'Oil on Panel',
    src: '/art/hayley-williams.jpg',
    width: 1565,
    height: 1998,
    alt: 'Oil portrait of Hayley Williams with vivid blue hair on a burnt-orange background',
  },
  {
    slug: 'evie',
    title: 'Evie',
    medium: 'Oil on Panel',
    src: '/art/evie.jpg',
    width: 1569,
    height: 1998,
    alt: 'Oil portrait of Evie',
  },
  {
    slug: 'john-lennon',
    title: 'John Lennon',
    medium: 'Oil on Panel',
    src: '/art/john-lennon.jpg',
    width: 1587,
    height: 1998,
    alt: 'Oil portrait of John Lennon',
  },
];

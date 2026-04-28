import type { Metadata } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Jamie Diamonds — Portrait Artist',
    template: '%s — Jamie Diamonds',
  },
  description:
    'Portrait artist bringing pop-punk energy and a different perspective to human and pet portraiture. Commissions open.',
  metadataBase: new URL('https://www.jamiediamonds.com'),
  openGraph: {
    title: 'Jamie Diamonds — Portrait Artist',
    description:
      'Portrait artist bringing pop-punk energy and a different perspective to human and pet portraiture.',
    url: 'https://www.jamiediamonds.com',
    siteName: 'Jamie Diamonds',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

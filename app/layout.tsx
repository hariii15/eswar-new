import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';

const display = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eswar Anand | Visual Storyteller & Editor',
  description:
    'Eswar - Visual Storyteller, Editor, Designer, and AI Native Creator. An interactive portfolio and workflow experience.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%230b0b0a'/><circle cx='50' cy='50' r='30' fill='none' stroke='%23c8ff2e' stroke-width='6'/><path d='M50 8v84M8 50h84' stroke='%23c8ff2e' stroke-width='4'/></svg>",
  },
  openGraph: {
    title: 'Eswar Anand | Visual Storyteller & Editor',
    description: 'Editing, design, storytelling and AI, in service of cinema.',
    images: ['/Images/me.jpeg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}

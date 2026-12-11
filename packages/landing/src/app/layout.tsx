import type { Metadata } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
});

const DESCRIPTION =
  'foundational.brain.model — an open foundation model and inference package for OPM-MEG brain recordings: geometry-aware tokenizers, an encoder-only transformer, and a stable API for embeddings.';

export const metadata: Metadata = {
  metadataBase: new URL(
    'https://hieudoanm.github.io/foundational.brain.model/'
  ),
  title: {
    default: 'Foundational Brain',
    template: '%s — Foundational Brain',
  },
  description: DESCRIPTION,
  keywords: [
    'meg',
    'opm-meg',
    'eeg',
    'neuroscience',
    'foundation model',
    'brain recordings',
    'embeddings',
  ],
  authors: [{ name: 'Hieu Doan', url: 'https://hieudoanm.github.io' }],
  openGraph: {
    siteName: 'Foundational Brain',
    locale: 'en_US',
    type: 'website',
    title: 'Foundational Brain',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/foundational.brain.model/',
  },
};

// fbm-light is the DaisyUI default; fbm-dark applies automatically under
// prefers-color-scheme: dark (daisyui `prefersdark`) — no toggle needed.
const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
    <body>{children}</body>
  </html>
);

export default RootLayout;

import { Inter, Lusitana, Roboto, Bebas_Neue, Oswald } from 'next/font/google';

import { Geist, Geist_Mono } from 'next/font/google';

export const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const lusitana = Lusitana({
  variable: '--font-lusitana',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const bebasNeue = Bebas_Neue({
  variable: '--font-bebas',
  subsets: ['latin'],
  weight: ['400'],
});

export const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin'],
});

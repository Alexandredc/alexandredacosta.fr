'use client';

import './globals.css';

import { Open_Sans } from '@next/font/google';

const openSans = Open_Sans({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'optional'
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`h-full w-full ${openSans.variable}`} lang="en">
      <head />
      <body className="h-full w-full">{children}</body>
    </html>
  );
}

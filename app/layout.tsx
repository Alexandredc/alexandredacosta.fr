'use client';

import './globals.css';
import Script from 'next/script';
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
      <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=G-K0JHTS4FW6`} />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-K0JHTS4FW6', {
              page_path: window.location.pathname,
            });
          `
        }}
      />
      <body className="h-full w-full">{children}</body>
    </html>
  );
}

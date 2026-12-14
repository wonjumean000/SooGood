import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppProvider from '@/components/AppProvider';
import RoleSwitcher from '@/components/RoleSwitcher';
import { SITE_URL } from '@/lib/site';

const TITLE = 'SooGood — Korean recipes from LOVE SOO';
const DESCRIPTION =
  'Watch LOVE SOO cook Korean food in short clips. Get the recipe and the ingredients to make it at home.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'K-Scene',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg', apple: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'K-Scene',
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0c0a09' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppProvider>
          <RoleSwitcher />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/source-serif-4';
import './globals.css';
import AppProvider from '@/components/AppProvider';
import RoleSwitcher from '@/components/RoleSwitcher';

export const metadata: Metadata = {
  title: { default: 'K-Scene — K-beauty ingredient & regulatory intelligence', template: '%s | K-Scene' },
  description: 'Read a K-beauty ingredient list for the EU and the US: INCI scanner, product reports, retail matching and clip storyboards. SooGood, K-Glow, K-Spots and K-Combos in one place.',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-white">
      <body className="font-sans antialiased">
        <AppProvider>
          <RoleSwitcher />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

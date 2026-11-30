import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppProvider from '@/components/AppProvider';
import RoleSwitcher from '@/components/RoleSwitcher';

export const metadata: Metadata = {
  title: 'SooGood — Korean recipes from LOVE SOO',
  description: 'Watch LOVE SOO cook Korean food in short clips. Get the recipe and the ingredients to make it at home.',
  icons: { icon: '/favicon.svg' },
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

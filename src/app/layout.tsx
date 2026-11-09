import type { Metadata, Viewport } from 'next';
import './globals.css';
import AppProvider from '@/components/AppProvider';
import RoleSwitcher from '@/components/RoleSwitcher';

export const metadata: Metadata = {
  title: 'SooGood - Portal to Korea',
  description: 'K-Food discovery through short-form video. Recipes and rule-based English ingredient drafts with operator review. Demo sandbox with sample data.',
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

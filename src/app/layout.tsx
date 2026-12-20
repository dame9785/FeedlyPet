import type { ReactNode } from 'react';
import AppBackground from '@/components/layout/AppBackground';
import LogoutButton from '@/components/auth/LogoutButton';
import './globals.css';
import { Toaster } from 'sonner';

import { DM_Sans } from 'next/font/google';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>
        <AppBackground>
          {children}
          <Toaster position="top-right" richColors />
        </AppBackground>
      </body>
    </html>
  );
}

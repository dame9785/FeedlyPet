import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/lib/auth';
import AppBackground from '@/components/layout/AppBackground';
import Navbar from '@/components/layout/Navbar';

export const instant = false;

export default async function ProtectedLayout({ children }: Readonly<{ children: ReactNode }>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/login');
  }

  return (
    <AppBackground>
      <Navbar />
      <main>{children}</main>
    </AppBackground>
  );
}

import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/lib/auth';
import AppBackground from '@/components/layout/AppBackground';
import LogoutButton from '@/components/auth/LogoutButton';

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
      <LogoutButton></LogoutButton>
      <main>{children}</main>
    </AppBackground>
  );
}

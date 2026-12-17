'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

type AuthRedirectMode = 'guest' | 'authenticated';

interface UseAuthRedirectOptions {
  mode: AuthRedirectMode;
  redirectTo?: string;
}

export function useAuthRedirect({ mode, redirectTo }: UseAuthRedirectOptions) {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const isAuthenticated = !!session;

  useEffect(() => {
    if (isPending) return;

    if (mode === 'guest' && isAuthenticated) {
      router.replace(redirectTo ?? '/');
    }

    if (mode === 'authenticated' && !isAuthenticated) {
      router.replace(redirectTo ?? '/login');
    }
  }, [isPending, isAuthenticated, mode, redirectTo, router]);

  const isRedirecting = isPending || (mode === 'guest' && isAuthenticated) || (mode === 'authenticated' && !isAuthenticated);

  return {
    session,
    isAuthenticated,
    isPending,
    isRedirecting,
  };
}

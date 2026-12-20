'use client';

import Button from '@/components/ui/Button';
import { Signout } from '@/lib/auth-actions';
import HandleAuthError from '@/utils/handleAuthError';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  //Handle signout
  const handleSignout = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const { error } = await Signout();

      if (error) {
        HandleAuthError('Failed to logout', 'Failed to logout, please try again.');
        return;
      }
      router.push('/login');
    } catch (error: unknown) {
      HandleAuthError('Failed to logout', 'An unexpected error occurred. Please try again.');
      console.error('Unexpected error', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button variant="primary" size="m" onClick={handleSignout} disabled={isLoading}>
      {isLoading ? 'Signing out...' : 'Sign out'}
    </Button>
  );
}

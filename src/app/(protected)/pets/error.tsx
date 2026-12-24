'use client';

import { useEffect } from 'react';

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function PetsError({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[50vh] items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-(--border) bg-(--card) p-8 text-center shadow-sm">
        <h2 className="text-xl font-semibold text-(--foreground)">Something went wrong</h2>

        <p className="mt-3 text-sm text-(--muted-foreground)">We couldnt load your pets. Please try again.</p>

        <button onClick={() => reset()} className="mt-6 rounded-xl bg-(--primary) px-6 py-3 font-medium text-(--primary-foreground) transition-opacity hover:opacity-90">
          Try again
        </button>
      </div>
    </section>
  );
}

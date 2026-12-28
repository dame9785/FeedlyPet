import Link from 'next/link';

import { ArrowRight, Clock3, Utensils } from 'lucide-react';

import type { FeedingLog } from '@/generated/prisma/client';

type Props = {
  feedingLogs: FeedingLog[];
  petSlug: string;
};

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Europe/Stockholm',
});

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Stockholm',
});

export default function FeedingSummary({ feedingLogs, petSlug }: Props) {
  return (
    <section className="border-border bg-surface rounded-xl border p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-heading-lg text-text-primary font-semibold">Feeding activity</h2>

          <p className="text-text-secondary mt-1 text-sm">Your pets three latest meals.</p>
        </div>

        <div className="bg-surface-elevated text-primary flex size-11 shrink-0 items-center justify-center rounded-lg">
          <Utensils size={21} aria-hidden="true" />
        </div>
      </div>

      {feedingLogs.length === 0 ? (
        <div className="bg-surface-elevated rounded-lg px-4 py-8 text-center">
          <Utensils size={28} aria-hidden="true" className="text-text-muted mx-auto mb-3" />

          <p className="text-text-primary font-medium">No feeding activity yet</p>

          <p className="text-text-secondary mt-1 text-sm">Feeding records will appear here once you log a meal.</p>
        </div>
      ) : (
        <div className="divide-border flex flex-col divide-y">
          {feedingLogs.map((feeding) => (
            <div key={feeding.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
              <div className="bg-surface-elevated text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                <Utensils size={19} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-text-primary font-medium">{feeding.foodName || 'Meal'}</p>

                <div className="text-text-secondary mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="flex items-center gap-1">
                    <Clock3 size={13} aria-hidden="true" />
                    {dateFormatter.format(feeding.fedAt)}
                    {' · '}
                    {timeFormatter.format(feeding.fedAt)}
                  </span>

                  <span className="bg-surface-elevated text-text-primary rounded-md px-2 py-1 font-medium">{feeding.amountGrams} g</span>
                </div>

                {feeding.notes && <p className="text-text-muted mt-2 text-sm">{feeding.notes}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="border-border mt-6 border-t pt-4">
        <Link href={`/pets/${petSlug}/feed`} className="text-primary hover:text-primary-hover inline-flex items-center gap-2 text-sm font-medium transition-colors">
          View feeding history
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

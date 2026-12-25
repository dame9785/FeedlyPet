import { FeedingLog } from '@/generated/prisma/client';
import PetMealCard from './PetMealCard';

type Props = {
  feedingLogs: FeedingLog[];
};

export default function PetFeedingHistory({ feedingLogs }: Props) {
  // Group feeding logs by date
  const groupedFeedingLogs = Object.groupBy(feedingLogs, (feeding) =>
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Stockholm',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(feeding.fedAt),
  );

  return (
    <div className="grid grid-cols-2 gap-4">
      {Object.entries(groupedFeedingLogs).map(([date, meals]) => {
        if (!meals) return null;

        const dailyTotal = meals.reduce((total, meal) => total + meal.amountGrams, 0);

        const formattedDate = new Intl.DateTimeFormat('en-GB', {
          dateStyle: 'long',
          timeZone: 'Europe/Stockholm',
        }).format(new Date(`${date}T12:00:00`));

        return (
          <article key={date} className="border-border bg-surface rounded-2xl border p-5">
            {/* Date and daily total */}
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">{formattedDate}</h3>
                <p className="text-secondary text-m">
                  {meals.length} {meals.length === 1 ? 'meal' : 'meals'} recorded
                </p>
              </div>

              <div className="text-right">
                <p className="text-primary text-lg font-bold tabular-nums">{dailyTotal} g</p>
                <p className="text-secondary text-m">Daily total</p>
              </div>
            </div>

            {/* Meals */}
            <PetMealCard meals={meals} />
          </article>
        );
      })}
    </div>
  );
}

import { FeedingLog } from '@/generated/prisma/client';
import PetMealCard from './PetMealCard';

type Props = {
  feedingLogs: FeedingLog[];
};

const dateKeyFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Stockholm',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long',
  timeZone: 'Europe/Stockholm',
});

export default function PetFeedingHistory({ feedingLogs }: Props) {
  if (feedingLogs.length === 0) {
    return (
      <div className="border-border bg-surface rounded-2xl border p-8 text-center">
        <h3 className="font-semibold">No feeding history yet</h3>
        <p className="text-secondary mt-2 text-sm">Start by recording your pets first meal.</p>
      </div>
    );
  }

  const groupedFeedingLogs = Object.groupBy(feedingLogs, (feeding) => dateKeyFormatter.format(feeding.fedAt));

  const sortedDays = Object.entries(groupedFeedingLogs).sort(([dateA], [dateB]) => dateB.localeCompare(dateA));

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {sortedDays.map(([date, meals]) => {
        if (!meals) return null;

        const dailyTotal = meals.reduce((total, meal) => total + meal.amountGrams, 0);

        const formattedDate = dateFormatter.format(new Date(`${date}T12:00:00`));

        return (
          <article key={date} className="border-border bg-surface rounded-2xl border p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">{formattedDate}</h3>

                <p className="text-secondary text-sm">
                  {meals.length} {meals.length === 1 ? 'meal' : 'meals'} recorded
                </p>
              </div>

              <div className="text-right">
                <p className="text-primary text-lg font-bold tabular-nums">{dailyTotal} g</p>

                <p className="text-secondary text-sm">Daily total</p>
              </div>
            </div>

            <PetMealCard meals={meals} />
          </article>
        );
      })}
    </div>
  );
}

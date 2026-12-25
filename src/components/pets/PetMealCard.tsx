import { FeedingLog } from '@/generated/prisma/client';

type Props = {
  meals: FeedingLog[];
};

export default function PetMealCard({ meals }: Props) {
  return (
    <div className="border-border mt-5 border-t pt-5">
      <div className="flex flex-col gap-3">
        {meals.map((meal, index) => (
          <div key={meal.id} className="bg-surface-elevated border-border flex items-center gap-3 rounded-xl border px-4 py-3">
            <span className="text-secondary text-base font-semibold">Meal {index + 1}</span>

            <span className="text-primary text-m font-bold tabular-nums">
              {new Intl.DateTimeFormat('en-GB', {
                timeStyle: 'short',
                timeZone: 'Europe/Stockholm',
              }).format(meal.fedAt)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
